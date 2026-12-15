package edu.scd.backend.checkout; 
 
import edu.scd.backend.checkout.dto.CheckoutRequest; 
import edu.scd.backend.checkout.dto.CheckoutResponse; 
import org.springframework.http.ResponseEntity; 
import org.springframework.web.bind.annotation.*; 
 
@RestController 
@RequestMapping("/api/v1/checkout") 
public class CheckoutController { 
    private final CheckoutService checkoutService; 
 
    public CheckoutController(CheckoutService checkoutService) { 
        this.checkoutService = checkoutService; 
    } 
 
    @PostMapping 
 
    public ResponseEntity<CheckoutResponse> checkout(@RequestBody CheckoutRequest request) { 
        CheckoutResponse response = checkoutService.processCheckout(request); 
        return ResponseEntity.ok(response); 
    } 
} 