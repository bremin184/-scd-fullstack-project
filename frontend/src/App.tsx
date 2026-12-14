import { useEffect, useState } from 'react'; 
import { fetchSystemHealth } from './services/healthService'; 
import { submitCheckout } from './services/checkoutService'; 
import type { HealthStatus } from './types/health'; 
import type{ CheckoutReceipt, OrderItem } from './types/checkout'; 
import { SummaryCard } from './components/SummaryCard'; 
import { ReceiptBadge } from './components/ReceiptBadge'; 
 
const SAMPLE_CART: OrderItem[] = [ 
  { productName: 'Mechanical Keyboard', quantity: 1, unitPrice: 8500 }, 
  { productName: 'USB-C Hub Adapter', quantity: 2, unitPrice: 2250 }, 
]; 
 
export function App() { 
  const [health, setHealth] = useState<HealthStatus | null>(null); 
  const [paymentMethod, setPaymentMethod] = useState<'MPESA' | 'CARD' | 'AIRTEL'>('MPESA'); 
  const [channel, setChannel] = useState<'EMAIL' | 'SMS'>('SMS'); 
  const [receipt, setReceipt] = useState<CheckoutReceipt | null>(null); 
  const [error, setError] = useState<string | null>(null); 
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false); 
 
  useEffect(() => { 
    fetchSystemHealth().then(setHealth).catch(() => setHealth(null)); 
  }, []); 
 
  async function handleCheckout() { 
 
    setIsSubmitting(true); 
    setError(null); 
    try { 
      const result = await submitCheckout({ 
        customerEmail: 'customer@example.co.ke', 
        customerPhone: '0712345678', 
        paymentMethod, 
        notificationChannel: channel, 
        items: SAMPLE_CART, 
      }); 
      setReceipt(result); 
    } catch (err: unknown) { 
      setError(err instanceof Error ? err.message : 'Checkout failed'); 
    } finally { 
      setIsSubmitting(false); 
    } 
  } 
 
  return ( 
    <div className="min-h-screen bg-slate-50 py-10 px-4"> 
      <main className="max-w-2xl mx-auto"> 
        <header className="flex items-center justify-between mb-8"> 
          <div> 
            <h1 className="text-2xl font-bold text-slate-900">SCD E-Commerce Checkout</h1> 
            <p className="text-sm text-slate-500">SOLID Architecture &amp; Composable UI</p> 
          </div> 
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${ 
            health?.status === 'UP' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800' 
          }`}> 
            API: {health?.status ?? 'OFFLINE'} 
          </span> 
        </header> 
 
        <SummaryCard title="1. Cart Items"> 
          <ul className="divide-y divide-slate-100 text-sm"> 
            {SAMPLE_CART.map((item) => ( 
              <li key={item.productName} className="py-2 flex justify-between text-slate-700"> 
                <span>{item.productName} &times; {item.quantity}</span> 
                <span className="font-medium">KES {(item.quantity * 
item.unitPrice).toLocaleString()}</span> 
              </li> 
            ))} 
          </ul> 
        </SummaryCard> 
 
        <SummaryCard title="2. Payment &amp; Receipt Preferences"> 
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5"> 
            <div> 
              <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Payment 
Gateway</label> 
              <select 
                value={paymentMethod} 
                onChange={(e) => setPaymentMethod(e.target.value as 'MPESA' | 'CARD' | 'AIRTEL')} 
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white" 
              > 
                <option value="MPESA">M-Pesa STK Push</option> 
                <option value="AIRTEL">Airtel Money</option> 
                <option value="CARD">Credit / Debit Card</option> 
              </select> 
            </div> 
            <div> 
              <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Receipt Channel</label> 
              <select 
                value={channel} 
                onChange={(e) => setChannel(e.target.value as 'EMAIL' | 'SMS')} 
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white" 
              > 
                <option value="SMS">SMS Notification</option> 
                <option value="EMAIL">Email Receipt</option> 
              </select> 
            </div> 
          </div> 
          <button 
            onClick={handleCheckout} 
            disabled={isSubmitting} 
            className="w-full rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white 
font-semibold py-2.5 text-sm transition cursor-pointer" 
          > 
            {isSubmitting ? 'Processing Order...' : 'Complete Checkout (Includes 16% VAT)'} 
          </button> 
        </SummaryCard> 
 
        {error && ( 
          <div className="rounded-lg bg-rose-50 border border-rose-200 p-4 text-sm text-rose-800 mb-5"> 
            <strong>Checkout Error:</strong> {error} 
          </div> 
        )} 
 
        {receipt && ( 
          <SummaryCard title="3. Official Order Receipt"> 
            <div className="space-y-2 text-sm text-slate-700 mb-4"> 
              <div className="flex justify-between"><span>Subtotal:</span><span>KES 
{receipt.subtotal.toLocaleString()}</span></div> 
              <div className="flex justify-between"><span>VAT (16%):</span><span>KES 
{receipt.tax.toLocaleString()}</span></div> 
              <div className="flex justify-between font-bold text-base text-slate-900 border-t pt-2"> 
                <span>Grand Total:</span><span>KES {receipt.total.toLocaleString()}</span> 
              </div> 
            </div> 
            <ReceiptBadge transactionRef={receipt.transactionRef} status={receipt.status} /> 
          </SummaryCard> 
        )} 
      </main> 
    </div> 
  ); 
} 
 
export default App;