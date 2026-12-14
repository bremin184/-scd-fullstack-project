import type { CheckoutReceipt, CheckoutRequest } from '../types/checkout'; 
 
const API_BASE_URL = 'http://localhost:8080/api/v1'; 
 
export async function submitCheckout(payload: CheckoutRequest): Promise<CheckoutReceipt> { 
  const response = await fetch(`${API_BASE_URL}/checkout`, { 
    method: 'POST', 
    headers: { 'Content-Type': 'application/json' }, 
    body: JSON.stringify(payload), 
  }); 
 
  if (!response.ok) { 
    throw new Error(`Checkout failed with status: ${response.status}`); 
  } 
 
  return response.json() as Promise<CheckoutReceipt>; 
}