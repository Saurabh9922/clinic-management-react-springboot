package com.clinic.controller;

import com.clinic.config.SessionUser;
import com.clinic.dto.Dtos.ProfileResponse;
import com.clinic.service.AppointmentService;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profile")
public class ProfileController {

    @Autowired private AppointmentService appointmentService;

    @GetMapping
    public ProfileResponse profile(HttpSession session) {
        SessionUser u = (SessionUser) session.getAttribute(SessionUser.ATTRIBUTE);
        return new ProfileResponse(u.id(), u.username(), u.role(), appointmentService.countForPatient(u.id()));
    }
}
