package edu.scd.backend.checkout.notification; 
 
import edu.scd.backend.checkout.dto.CheckoutRequest; 
 
public interface ReceiptNotifier { 
    String supportedChannel(); 
    void sendReceipt(CheckoutRequest request, String transactionRef, double totalAmount); 
} 