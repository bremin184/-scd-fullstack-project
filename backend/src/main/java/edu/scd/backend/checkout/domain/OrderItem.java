package edu.scd.backend.checkout.domain; 
 
public record OrderItem( 
    String productName, 
    int quantity, 
    double unitPrice 
) { 
    public double lineTotal() { 
        return quantity * unitPrice; 
 
    } 
} 