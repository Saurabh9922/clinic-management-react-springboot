package com.clinic.config;

import java.io.Serializable;

/** Minimal identity kept in the HTTP session (never the password hash). */
public record SessionUser(Long id, String username, String role) implements Serializable {
    public static final String ATTRIBUTE = "user";
    public boolean isAdmin() { return "ADMIN".equals(role); }
}
