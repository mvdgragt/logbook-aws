package se.logbook.backend.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import se.logbook.backend.model.AuthRequest;
import se.logbook.backend.model.AuthResponse;
import se.logbook.backend.service.AuthService;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@Tag(name = "Authentication", description = "Registrering och inloggning")
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    @Operation(summary = "Registrera användare", description = "Skapar ett nytt konto och returnerar JWT-token")
    public AuthResponse register(@RequestBody AuthRequest request) {
        return authService.register(request);
    }

    @PostMapping("/login")
    @Operation(summary = "Logga in", description = "Autentiserar användaren och returnerar JWT-token")
    public AuthResponse login(@RequestBody AuthRequest request) {
        return authService.login(request);
    }
}