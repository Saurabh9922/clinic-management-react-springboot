package com.clinic.service;

import com.clinic.entity.User;
import com.clinic.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Optional;

@Service
public class AuthService {

    @Autowired private UserRepository userRepository;
    @Autowired private PasswordEncoder passwordEncoder;

    public void register(User user) {
        if (userRepository.findByUsername(user.getUsername()).isPresent()) {
            throw new RuntimeException("Username already exists");
        }
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        userRepository.save(user);
    }

    /**
     * Passwords are stored as BCrypt hashes. Accounts created by the original
     * application still hold plain-text passwords; they keep working and are
     * transparently upgraded to BCrypt on their next successful login.
     */
    public User login(String username, String password) {
        Optional<User> userOpt = userRepository.findByUsername(username);
        if (userOpt.isEmpty()) return null;

        User user = userOpt.get();
        String stored = user.getPassword();

        if (isBcrypt(stored)) {
            return passwordEncoder.matches(password, stored) ? user : null;
        }

        // legacy plain-text record
        boolean ok = MessageDigest.isEqual(
                stored.getBytes(StandardCharsets.UTF_8), password.getBytes(StandardCharsets.UTF_8));
        if (!ok) return null;
        user.setPassword(passwordEncoder.encode(password));
        return userRepository.save(user);
    }

    private boolean isBcrypt(String s) {
        return s != null && (s.startsWith("$2a$") || s.startsWith("$2b$") || s.startsWith("$2y$"));
    }
}
