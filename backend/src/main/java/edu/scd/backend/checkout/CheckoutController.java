package edu.scd.backend.checkout;

import org.Springframework.http.ResponseEntity;
import org.Springframework.web.bind.annotation.RequestMapping;
import org.Springframework.web.bind.annotation.RestController;
import org.Springframework.web.bind.annotation.GetMapping;


@RestController
@RequestMapping('api/v1/checkout');
public Class CheckoutController{


    @GetMapping
    public ResponseEntity<CheckoutResponse> checkout(){

        CheckoutResponse response = new CheckooutResponse();
         
        return ResponseEntity.ok(response);
    }
}
