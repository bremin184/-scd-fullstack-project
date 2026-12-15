package edu.scd.backend.checkout.domain; 
 
import java.util.List; 
 
public record OrderSummary(List<OrderItem> items) { 
    public static final double VAT_RATE = 0.16; 
 
    public double subtotal() { 
        return items.stream() 
            .mapToDouble(OrderItem::lineTotal) 
            .sum(); 
    } 
 
    public double vatAmount() { 
        return subtotal() * VAT_RATE; 
    } 
 
    public double grandTotal() { 
        return subtotal() + vatAmount(); 
    } 
} 