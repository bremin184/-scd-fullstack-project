export interface OrderItem { 
  productName: string; 
  quantity: number; 
  unitPrice: number; 
} 

 
export interface CheckoutRequest { 
  customerEmail: string; 
  customerPhone: string; 
  paymentMethod: 'MPESA' | 'CARD' | 'AIRTEL'; 
  notificationChannel: 'EMAIL' | 'SMS'; 
  items: OrderItem[]; 
} 
 
export interface CheckoutReceipt { 
  subtotal: number; 
  tax: number; 
  total: number; 
  transactionRef: string; 
  status: string; 
} 