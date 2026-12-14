package edu.scd.backend.checkout.dto; 
 
public record CheckoutResponse( 
    double subtotal, 
    double tax, 
    double total, 
    String transactionRef, 
    String status 
) {} 