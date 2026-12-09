package com.clinic.controller;

import com.clinic.config.SessionUser;
import com.clinic.dto.Dtos.*;
import com.clinic.entity.Doctor;
import com.clinic.entity.TimeSlot;
import com.clinic.entity.User;
import com.clinic.service.AppointmentService;
import com.clinic.service.DoctorService;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.util.List;

/** Patient appointments (session user only). */
@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {

    @Autowired private DoctorService doctorService;
    @Autowired private AppointmentService appointmentService;

    private User currentUser(HttpSession session) {
        SessionUser su = (SessionUser) session.getAttribute(SessionUser.ATTRIBUTE);
        User u = new User();          // AppointmentService only needs the id (it re-fetches managed entities)
        u.setId(su.id());
        u.setUsername(su.username());
        u.setRole(su.role());
        return u;
    }

    @GetMapping
    public List<AppointmentResponse> mine(HttpSession session) {
        return appointmentService.getAppointmentsByUser(currentUser(session))
                .stream().map(AppointmentResponse::of).toList();
    }

    @PostMapping
    public ResponseEntity<?> book(@RequestBody BookingRequest req, HttpSession session) {
        if (req.doctorId() == null || req.slotId() == null || req.date() == null || req.date().isBlank()) {
            return ResponseEntity.badRequest().body(new MessageResponse("Please select a time slot and pick a date."));
        }
        LocalDate date;
        try {
            date = LocalDate.parse(req.date());
        } catch (DateTimeParseException e) {
            return ResponseEntity.badRequest().body(new MessageResponse("Invalid date."));
        }
        if (date.isBefore(LocalDate.now())) {
            return ResponseEntity.badRequest().body(new MessageResponse("Appointment date cannot be in the past."));
        }

        Doctor doctor = doctorService.getDoctorById(req.doctorId());
        boolean slotBelongsToDoctor = appointmentService.getAvailableSlots(doctor).stream()
                .map(TimeSlot::getId).anyMatch(id -> id.equals(req.slotId()));
        if (!slotBelongsToDoctor) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(new MessageResponse("That slot was just booked. Please pick another."));
        }

        try {
            appointmentService.bookAppointment(currentUser(session), doctor, req.slotId(), date);
        } catch (Exception e) {
            System.err.println("=== BOOKING ERROR: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(new MessageResponse("That slot was just booked. Please pick another."));
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(new MessageResponse("Appointment booked successfully!"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<MessageResponse> cancel(@PathVariable Long id, HttpSession session) {
        appointmentService.cancelAppointment(id, currentUser(session).getId());
        return ResponseEntity.ok(new MessageResponse("Appointment cancelled."));
    }
}
