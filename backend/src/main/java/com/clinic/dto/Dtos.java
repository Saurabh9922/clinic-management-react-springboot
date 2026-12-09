package com.clinic.dto;

import com.clinic.entity.Appointment;
import com.clinic.entity.Doctor;
import com.clinic.entity.TimeSlot;
import com.clinic.entity.User;

import java.util.List;

/** Request / response DTOs for the REST API (entities are never serialised directly). */
public final class Dtos {

    private Dtos() {}

    // ── Requests ─────────────────────────────────────────────────────────────
    public record LoginRequest(String username, String password) {}
    public record RegisterRequest(String username, String password) {}
    public record DoctorRequest(String name, String specialization) {}
    public record BookingRequest(Long doctorId, Long slotId, String date) {}
    public record PredictRequest(List<String> symptoms) {}
    public record SlotRequest(String startTime, String endTime) {}

    // ── Responses ────────────────────────────────────────────────────────────
    public record MessageResponse(String message) {}

    public record UserResponse(Long id, String username, String role) {
        public static UserResponse of(User u) {
            return new UserResponse(u.getId(), u.getUsername(), u.getRole());
        }
    }

    public record DoctorResponse(Long id, String name, String specialization) {
        public static DoctorResponse of(Doctor d) {
            return new DoctorResponse(d.getId(), d.getName(), d.getSpecialization());
        }
    }

    public record SlotResponse(Long id, String startTime, String endTime, boolean booked) {
        public static SlotResponse of(TimeSlot s) {
            return new SlotResponse(s.getId(), s.getStartTime().toString(),
                    s.getEndTime().toString(), s.isBooked());
        }
    }

    public record AppointmentResponse(Long id, String date, DoctorResponse doctor, SlotResponse timeSlot,
                                      Long patientId, String patientUsername, String status) {
        public static AppointmentResponse of(Appointment a) {
            return new AppointmentResponse(
                    a.getId(),
                    a.getDate().toString(),
                    DoctorResponse.of(a.getDoctor()),
                    SlotResponse.of(a.getTimeSlot()),
                    a.getPatient().getId(),
                    a.getPatient().getUsername(),
                    "Confirmed");
        }
    }

    public record PredictionResponse(String disease, String specialization,
                                     List<DoctorResponse> doctors, List<String> selectedSymptoms) {}

    public record PatientResponse(Long id, String username, long appointmentCount) {}

    public record ProfileResponse(Long id, String username, String role, long appointmentCount) {}

    public record StatsResponse(long totalDoctors, long totalPatients,
                                long totalAppointments, long availableSlots) {}
}
