package edu.scd.backend.checkout.payment; 
 
import edu.scd.backend.checkout.dto.CheckoutRequest; 
 
public interface PaymentProcessor { 
    String supportedMethod(); 
    String charge(CheckoutRequest request, double amount); 
} 