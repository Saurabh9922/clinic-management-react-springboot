package com.clinic.controller;

import com.clinic.dto.Dtos.*;
import com.clinic.entity.Doctor;
import com.clinic.service.AppointmentService;
import com.clinic.service.DoctorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Comparator;
import java.util.List;

/** Doctor browsing + slot listing for any logged-in user (replaces /book and /slots/{id}). */
@RestController
@RequestMapping("/api/doctors")
public class DoctorController {

    @Autowired private DoctorService doctorService;
    @Autowired private AppointmentService appointmentService;

    @GetMapping
    public List<DoctorResponse> all() {
        return doctorService.getAllDoctors().stream()
                .sorted(Comparator.comparing(Doctor::getId))
                .map(DoctorResponse::of).toList();
    }

    @GetMapping("/{id}")
    public DoctorResponse one(@PathVariable Long id) {
        return DoctorResponse.of(doctorService.getDoctorById(id));
    }

    /** Available (unbooked) slots only – same as the original slot page. */
    @GetMapping("/{id}/slots")
    public List<SlotResponse> availableSlots(@PathVariable Long id) {
        Doctor doctor = doctorService.getDoctorById(id);
        return appointmentService.getAvailableSlots(doctor).stream()
                .sorted(Comparator.comparing(s -> s.getStartTime()))
                .map(SlotResponse::of).toList();
    }
}
