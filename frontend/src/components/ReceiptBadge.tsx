interface ReceiptBadgeProps { 
  transactionRef: string; 
  status: string; 
} 
 
export function ReceiptBadge({ transactionRef, status }: ReceiptBadgeProps) { 
  return ( 
    <div className="flex items-center justify-between rounded-lg bg-emerald-50 border border-emerald-200 
px-4 py-3 text-emerald-900"> 
      <span className="font-semibold text-sm uppercase tracking-wide">{status}</span> 
      <span className="text-sm"> 
        Ref: <code className="font-mono font-bold bg-emerald-100 px-2 py-0.5 
rounded">{transactionRef}</code> 
      </span> 
    </div> 
  ); 
}