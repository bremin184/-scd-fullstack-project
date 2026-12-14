package edu.scd.backend.checkout.dto; 
 
import edu.scd.backend.checkout.domain.OrderItem; 
import java.util.List; 
 
public record CheckoutRequest( 
    String customerEmail, 
    String customerPhone, 
    String paymentMethod, 
    String notificationChannel, 
    List<OrderItem> items 
) {} 