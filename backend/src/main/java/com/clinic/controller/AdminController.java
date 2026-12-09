package com.clinic.controller;

import com.clinic.dto.Dtos.*;
import com.clinic.entity.Doctor;
import com.clinic.repository.UserRepository;
import com.clinic.service.AppointmentService;
import com.clinic.service.DoctorService;
import com.clinic.service.TimeSlotService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalTime;
import java.time.format.DateTimeParseException;
import java.util.List;

/** Admin-only endpoints (enforced by SessionInterceptor for /api/admin/**). */
@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired private DoctorService doctorService;
    @Autowired private AppointmentService appointmentService;
    @Autowired private TimeSlotService timeSlotService;
    @Autowired private UserRepository userRepository;

    // ── Dashboard ────────────────────────────────────────────────────────────
    @GetMapping("/stats")
    public StatsResponse stats() {
        return new StatsResponse(doctorService.countDoctors(),
                userRepository.countByRole("PATIENT"),
                appointmentService.countAppointments(),
                timeSlotService.countAvailable());
    }

    // ── Doctors ──────────────────────────────────────────────────────────────
    @PostMapping("/doctors")
    public ResponseEntity<?> addDoctor(@RequestBody DoctorRequest req) {
        String error = validateDoctor(req);
        if (error != null) return ResponseEntity.badRequest().body(new MessageResponse(error));
        try {
            Doctor doctor = new Doctor();
            doctor.setName(req.name().trim());
            doctor.setSpecialization(req.specialization().trim());
            doctorService.addDoctor(doctor);
            return ResponseEntity.status(HttpStatus.CREATED).body(DoctorResponse.of(doctor));
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new MessageResponse("Failed to add doctor: " + e.getMessage()));
        }
    }

    @PutMapping("/doctors/{id}")
    public ResponseEntity<?> updateDoctor(@PathVariable Long id, @RequestBody DoctorRequest req) {
        String error = validateDoctor(req);
        if (error != null) return ResponseEntity.badRequest().body(new MessageResponse(error));
        return ResponseEntity.ok(DoctorResponse.of(
                doctorService.updateDoctor(id, req.name().trim(), req.specialization().trim())));
    }

    @DeleteMapping("/doctors/{id}")
    public ResponseEntity<MessageResponse> deleteDoctor(@PathVariable Long id) {
        doctorService.getDoctorById(id); // 404 if missing
        if (appointmentService.doctorHasAppointments(id)) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(new MessageResponse(
                    "This doctor has appointments. Cancel them from All Appointments before deleting the doctor."));
        }
        doctorService.deleteDoctor(id);
        return ResponseEntity.ok(new MessageResponse("Doctor deleted successfully."));
    }

    // ── Time slots ───────────────────────────────────────────────────────────
    @GetMapping("/doctors/{id}/slots")
    public List<SlotResponse> slots(@PathVariable Long id) {
        doctorService.getDoctorById(id);
        return timeSlotService.getSlotsForDoctor(id).stream().map(SlotResponse::of).toList();
    }

    @PostMapping("/doctors/{id}/slots")
    public ResponseEntity<?> addSlot(@PathVariable Long id, @RequestBody SlotRequest req) {
        try {
            LocalTime start = LocalTime.parse(req.startTime());
            LocalTime end   = LocalTime.parse(req.endTime());
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(SlotResponse.of(timeSlotService.addSlot(id, start, end)));
        } catch (DateTimeParseException | NullPointerException e) {
            return ResponseEntity.badRequest().body(new MessageResponse("Start and end time are required (HH:mm)."));
        }
    }

    @DeleteMapping("/slots/{id}")
    public MessageResponse deleteSlot(@PathVariable Long id) {
        timeSlotService.deleteSlot(id);
        return new MessageResponse("Slot deleted.");
    }

    // ── Appointments ─────────────────────────────────────────────────────────
    @GetMapping("/appointments")
    public List<AppointmentResponse> appointments() {
        return appointmentService.getAllAppointments().stream().map(AppointmentResponse::of).toList();
    }

    @DeleteMapping("/appointments/{id}")
    public MessageResponse cancelAppointment(@PathVariable Long id) {
        appointmentService.cancelAppointment(id, null);
        return new MessageResponse("Appointment cancelled.");
    }

    // ── Patients ─────────────────────────────────────────────────────────────
    @GetMapping("/patients")
    public List<PatientResponse> patients() {
        return userRepository.findByRoleOrderByUsernameAsc("PATIENT").stream()
                .map(u -> new PatientResponse(u.getId(), u.getUsername(), appointmentService.countForPatient(u.getId())))
                .toList();
    }

    @DeleteMapping("/patients/{id}")
    public MessageResponse deletePatient(@PathVariable Long id) {
        appointmentService.deletePatient(id);
        return new MessageResponse("Patient removed.");
    }

    private String validateDoctor(DoctorRequest req) {
        if (req.name() == null || req.name().trim().length() < 2) return "Doctor name must be at least 2 characters.";
        if (req.specialization() == null || req.specialization().isBlank()) return "Specialization is required.";
        return null;
    }
}
