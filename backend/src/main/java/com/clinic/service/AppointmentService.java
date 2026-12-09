package com.clinic.service;

import com.clinic.entity.*;
import com.clinic.repository.AppointmentRepository;
import com.clinic.repository.DoctorRepository;
import com.clinic.repository.TimeSlotRepository;
import com.clinic.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
public class AppointmentService {

    @Autowired private AppointmentRepository appointmentRepository;
    @Autowired private TimeSlotRepository    timeSlotRepository;
    @Autowired private UserRepository        userRepository;
    @Autowired private DoctorRepository      doctorRepository;

    public List<TimeSlot> getAvailableSlots(Doctor doctor) {
        return timeSlotRepository.findByDoctorAndBookedFalse(doctor);
    }

    /**
     * Uses patient ID (not the detached entity) — safe with session user.
     */
    public List<Appointment> getAppointmentsByUser(User sessionUser) {
        return appointmentRepository.findByPatientId(sessionUser.getId());
    }

    @Transactional
    public void bookAppointment(User sessionUser, Doctor sessionDoctor, Long slotId, LocalDate date) {

        // ── FIX: Both User and Doctor from outside are DETACHED entities ──────
        // Re-fetch fresh managed copies inside this transaction using their IDs.
        // Without this, Hibernate throws:
        //   "detached entity passed to persist: com.clinic.entity.User"
        // which the controller catches and wrongly shows "slot taken".
        User managedPatient = userRepository.findById(sessionUser.getId())
                .orElseThrow(() -> new RuntimeException("Patient not found: " + sessionUser.getId()));

        Doctor managedDoctor = doctorRepository.findById(sessionDoctor.getId())
                .orElseThrow(() -> new RuntimeException("Doctor not found: " + sessionDoctor.getId()));
        // ─────────────────────────────────────────────────────────────────────

        TimeSlot slot = timeSlotRepository.findById(slotId)
                .orElseThrow(() -> new RuntimeException("Slot not found: " + slotId));

        if (slot.isBooked()) {
            throw new RuntimeException("Slot already booked!");
        }

        // Build and save appointment using fully managed entities
        Appointment appointment = new Appointment();
        appointment.setPatient(managedPatient);
        appointment.setDoctor(managedDoctor);
        appointment.setDate(date);
        appointment.setTimeSlot(slot);
        appointmentRepository.save(appointment);

        // Mark slot booked AFTER appointment saved (so rollback keeps slot free)
        slot.setBooked(true);
        timeSlotRepository.save(slot);
    }

    // ── Additions for the REST API ───────────────────────────────────────────

    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAllOrdered();
    }

    public long countAppointments() { return appointmentRepository.count(); }

    public long countForPatient(Long patientId) { return appointmentRepository.countByPatientId(patientId); }

    public boolean doctorHasAppointments(Long doctorId) { return appointmentRepository.existsByDoctorId(doctorId); }

    /** Cancels an appointment and frees its time slot. ownerId == null means admin (no ownership check). */
    @Transactional
    public void cancelAppointment(Long appointmentId, Long ownerId) {
        Appointment a = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new RuntimeException("Appointment not found: " + appointmentId));
        if (ownerId != null && !a.getPatient().getId().equals(ownerId)) {
            throw new SecurityException("You can only cancel your own appointments");
        }
        TimeSlot slot = a.getTimeSlot();
        appointmentRepository.delete(a);
        appointmentRepository.flush();
        slot.setBooked(false);
        timeSlotRepository.save(slot);
    }

    /** Removes a patient together with their appointments (their slots become free again). */
    @Transactional
    public void deletePatient(Long patientId) {
        User patient = userRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found: " + patientId));
        if (!"PATIENT".equals(patient.getRole())) {
            throw new RuntimeException("Only patient accounts can be deleted here");
        }
        for (Appointment a : appointmentRepository.findByPatientId(patientId)) {
            TimeSlot slot = a.getTimeSlot();
            appointmentRepository.delete(a);
            slot.setBooked(false);
            timeSlotRepository.save(slot);
        }
        appointmentRepository.flush();
        userRepository.delete(patient);
    }
}
