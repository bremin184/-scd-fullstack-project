package edu.scd.backend.checkout.payment; 
 
import edu.scd.backend.checkout.dto.CheckoutRequest; 
import org.springframework.stereotype.Component; 
import java.util.UUID; 
 
@Component 
public class CardPaymentProcessor implements PaymentProcessor { 
    private static final String METHOD = "CARD"; 
 
    @Override 
    public String supportedMethod() { 
        return METHOD; 
    } 
 
    @Override 
    public String charge(CheckoutRequest request, double amount) { 
        System.out.printf("Processing Card payment for %s: KES %.2f%n", 
            request.customerEmail(), amount); 
        return "CARD-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase(); 
    } 
}