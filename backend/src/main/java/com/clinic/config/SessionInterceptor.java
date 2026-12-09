package com.clinic.config;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpMethod;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

import java.io.IOException;

/**
 * Same rules as the original MVC interceptor, adapted for a JSON API:
 * - not logged in                → 401 JSON (was: redirect to /login)
 * - logged in, not ADMIN on /api/admin/** → 403 JSON (was: redirect to /dashboard?accessDenied=true)
 * - /api/appointments/** and /api/profile are patient-only
 */
@Component
public class SessionInterceptor implements HandlerInterceptor {

    private static final String[] PUBLIC_URLS = {
            "/api/auth/login", "/api/auth/register", "/api/auth/me", "/api/auth/logout", "/health"
    };

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler)
            throws IOException {

        if (HttpMethod.OPTIONS.matches(request.getMethod())) return true; // CORS pre-flight

        String path = request.getRequestURI();
        for (String pub : PUBLIC_URLS) {
            if (path.equals(pub)) return true;
        }

        HttpSession session = request.getSession(false);
        Object attr = (session != null) ? session.getAttribute(SessionUser.ATTRIBUTE) : null;

        if (!(attr instanceof SessionUser user)) {
            reject(response, 401, "Not authenticated");
            return false;
        }

        if (path.startsWith("/api/admin") && !user.isAdmin()) {
            reject(response, 403, "Admin access required");
            return false;
        }

        if ((path.startsWith("/api/appointments") || path.startsWith("/api/profile")) && user.isAdmin()) {
            reject(response, 403, "Patient access required");
            return false;
        }

        return true;
    }

    private void reject(HttpServletResponse response, int status, String message) throws IOException {
        response.setStatus(status);
        response.setContentType("application/json;charset=UTF-8");
        response.getWriter().write("{\"message\":\"" + message + "\"}");
    }
}
