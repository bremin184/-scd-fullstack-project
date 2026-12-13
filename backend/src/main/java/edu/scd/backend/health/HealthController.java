package edu.scd.backend.health;

import java.time.Instant;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/health")
public class HealthController {
    private static final String SERVICE_NAME = "scd-backend-api";
    private static final String STATUS_UP = "UP";

    @GetMapping
    public ResponseEntity<HealthResponse> checkHealth() {
        HealthResponse response = new HealthResponse(
            STATUS_UP,
            SERVICE_NAME,
            Instant.now()
        );
        return ResponseEntity.ok(response);
    }
}
