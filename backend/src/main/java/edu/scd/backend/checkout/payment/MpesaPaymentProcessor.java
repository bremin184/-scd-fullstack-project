package edu.scd.backend.checkout.payment; 
 
import edu.scd.backend.checkout.dto.CheckoutRequest; 
import org.springframework.stereotype.Component; 
import java.util.UUID; 
 
@Component 
public class MpesaPaymentProcessor implements PaymentProcessor { 
    private static final String METHOD = "MPESA"; 
 
    @Override 
    public String supportedMethod() { 
        return METHOD; 
    } 
 
    @Override 
    public String charge(CheckoutRequest request, double amount) { 
        System.out.printf("Initiating M-Pesa STK Push to %s for KES %.2f%n", 
            request.customerPhone(), amount); 
        return "MPESA-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase(); 
    } 
}