package edu.scd.backend.checkout.notification; 
 
import edu.scd.backend.checkout.dto.CheckoutRequest; 
import org.springframework.stereotype.Component; 
 
@Component 
public class EmailReceiptNotifier implements ReceiptNotifier { 
    private static final String CHANNEL = "EMAIL"; 
 

 
    @Override 
    public String supportedChannel() { 
        return CHANNEL; 
    } 
 
    @Override 
    public void sendReceipt(CheckoutRequest request, String transactionRef, double totalAmount) { 
        System.out.printf("Email receipt sent to %s | Ref: %s | Total: KES %.2f%n", 
            request.customerEmail(), transactionRef, totalAmount); 
    } 
} 