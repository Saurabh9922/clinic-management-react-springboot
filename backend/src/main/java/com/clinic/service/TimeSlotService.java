package com.clinic.service;

import com.clinic.entity.Doctor;
import com.clinic.entity.TimeSlot;
import com.clinic.repository.TimeSlotRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class TimeSlotService {

    @Autowired
    private TimeSlotRepository timeSlotRepository;

    /**
     * Generates 30-minute time slots from 09:00 to 17:00 for a doctor.
     * Saved in a single batch to avoid N+1 issues.
     */
    @Transactional
    public void generateSlots(Doctor doctor) {
        LocalTime start = LocalTime.of(9, 0);
        LocalTime end   = LocalTime.of(17, 0);

        List<TimeSlot> slots = new ArrayList<>();
        while (start.isBefore(end)) {
            LocalTime next = start.plusMinutes(30);
            TimeSlot slot = new TimeSlot();
            slot.setStartTime(start);
            slot.setEndTime(next);
            slot.setBooked(false);
            slot.setDoctor(doctor);
            slots.add(slot);
            start = next;
        }
        timeSlotRepository.saveAll(slots);
        System.out.println("✅ Generated " + slots.size() + " slots for " + doctor.getName());
    }

    // ── Additions for admin time-slot management ─────────────────────────────

    @Autowired
    private com.clinic.repository.DoctorRepository doctorRepository;

    @Autowired
    private com.clinic.repository.AppointmentRepository appointmentRepository;

    public List<TimeSlot> getSlotsForDoctor(Long doctorId) {
        return timeSlotRepository.findAllByDoctorIdOrdered(doctorId);
    }

    public long countAvailable() { return timeSlotRepository.countAvailable(); }

    @Transactional
    public TimeSlot addSlot(Long doctorId, LocalTime start, LocalTime end) {
        if (!end.isAfter(start)) throw new IllegalArgumentException("End time must be after start time");
        Doctor doctor = doctorRepository.findById(doctorId)
                .orElseThrow(() -> new RuntimeException("Doctor not found: " + doctorId));
        for (TimeSlot s : timeSlotRepository.findAllByDoctorIdOrdered(doctorId)) {
            if (start.isBefore(s.getEndTime()) && end.isAfter(s.getStartTime())) {
                throw new IllegalArgumentException("Slot overlaps with " + s.getStartTime() + " – " + s.getEndTime());
            }
        }
        TimeSlot slot = new TimeSlot();
        slot.setStartTime(start);
        slot.setEndTime(end);
        slot.setBooked(false);
        slot.setDoctor(doctor);
        return timeSlotRepository.save(slot);
    }

    @Transactional
    public void deleteSlot(Long slotId) {
        TimeSlot slot = timeSlotRepository.findById(slotId)
                .orElseThrow(() -> new RuntimeException("Slot not found: " + slotId));
        if (slot.isBooked() || appointmentRepository.existsByTimeSlotId(slotId)) {
            throw new IllegalStateException("A booked slot cannot be deleted. Cancel the appointment first.");
        }
        timeSlotRepository.delete(slot);
    }
}
