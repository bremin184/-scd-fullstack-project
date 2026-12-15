package edu.scd.backend.checkout; 
 
import edu.scd.backend.checkout.domain.OrderSummary; 
import edu.scd.backend.checkout.dto.CheckoutRequest; 
import edu.scd.backend.checkout.dto.CheckoutResponse; 
import edu.scd.backend.checkout.notification.ReceiptNotifier; 
import edu.scd.backend.checkout.payment.PaymentProcessor; 
import org.springframework.stereotype.Service; 
import java.util.List; 
 
@Service 
public class CheckoutService { 
    private static final String STATUS_COMPLETED = "COMPLETED"; 
    private final List<PaymentProcessor> paymentProcessors; 
    private final List<ReceiptNotifier> receiptNotifiers; 
    
    public CheckoutService( 
        List<PaymentProcessor> paymentProcessors, 
        List<ReceiptNotifier> receiptNotifiers 
    ) { 
        this.paymentProcessors = paymentProcessors; 
        this.receiptNotifiers = receiptNotifiers; 
    } 
 
    public CheckoutResponse processCheckout(CheckoutRequest request) { 
        if (request.items() == null || request.items().isEmpty()) { 
            throw new IllegalArgumentException("Order must contain at least one item"); 
        } 
 
        OrderSummary summary = new OrderSummary(request.items()); 
        double total = summary.grandTotal(); 
 
        PaymentProcessor processor = paymentProcessors.stream() 
            .filter(p -> p.supportedMethod().equalsIgnoreCase(request.paymentMethod())) 
            .findFirst() 
            .orElseThrow(() -> new IllegalArgumentException( 
                "Unsupported payment method: " + request.paymentMethod())); 
 
        ReceiptNotifier notifier = receiptNotifiers.stream() 
            .filter(n -> n.supportedChannel().equalsIgnoreCase(request.notificationChannel())) 
            .findFirst() 
            .orElseThrow(() -> new IllegalArgumentException( 
                "Unsupported notification channel: " + request.notificationChannel())); 
 
        String transactionRef = processor.charge(request, total); 
        notifier.sendReceipt(request, transactionRef, total); 
 
        return new CheckoutResponse( 
            summary.subtotal(), 
            summary.vatAmount(), 
            total, 
            transactionRef, 
            STATUS_COMPLETED 
        ); 
    } 
} 