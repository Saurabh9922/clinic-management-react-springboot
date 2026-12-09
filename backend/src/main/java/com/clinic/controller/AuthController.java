package com.clinic.controller;

import com.clinic.config.SessionUser;
import com.clinic.dto.Dtos.*;
import com.clinic.entity.User;
import com.clinic.service.AuthService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired private AuthService authService;

    /** Patient self-registration. The role is always PATIENT (admins cannot be self-registered). */
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest req) {
        if (isBlank(req.username()) || isBlank(req.password())) {
            return ResponseEntity.badRequest().body(new MessageResponse("Username and password are required"));
        }
        try {
            User user = new User();
            user.setUsername(req.username().trim());
            user.setPassword(req.password());
            user.setRole("PATIENT");
            authService.register(user);
            return ResponseEntity.status(HttpStatus.CREATED).body(new MessageResponse("Registration successful"));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(new MessageResponse("Username already taken"));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest req, HttpServletRequest request) {
        if (isBlank(req.username()) || isBlank(req.password())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(new MessageResponse("Invalid username or password."));
        }
        User user = authService.login(req.username().trim(), req.password());
        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(new MessageResponse("Invalid username or password."));
        }
        HttpSession old = request.getSession(false);
        if (old != null) request.changeSessionId();          // prevent session fixation
        HttpSession session = request.getSession(true);
        session.setAttribute(SessionUser.ATTRIBUTE, new SessionUser(user.getId(), user.getUsername(), user.getRole()));
        return ResponseEntity.ok(UserResponse.of(user));
    }

    @PostMapping("/logout")
    public ResponseEntity<MessageResponse> logout(HttpSession session) {
        session.invalidate();
        return ResponseEntity.ok(new MessageResponse("Logged out"));
    }

    /** Lets the React app restore the logged-in user on page reload. */
    @GetMapping("/me")
    public ResponseEntity<?> me(HttpServletRequest request) {
        HttpSession session = request.getSession(false);
        Object attr = session == null ? null : session.getAttribute(SessionUser.ATTRIBUTE);
        if (attr instanceof SessionUser u) {
            return ResponseEntity.ok(new UserResponse(u.id(), u.username(), u.role()));
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(new MessageResponse("Not authenticated"));
    }

    private boolean isBlank(String s) { return s == null || s.isBlank(); }
}
