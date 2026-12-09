package com.clinic.controller;

import com.clinic.dto.Dtos.*;
import com.clinic.entity.Doctor;
import com.clinic.service.DoctorService;
import com.clinic.service.PredictionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class PredictionController {

    @Autowired private PredictionService predictionService;
    @Autowired private DoctorService     doctorService;

    /** Symptom checkboxes, loaded dynamically from the CSV vocabulary. */
    @GetMapping("/symptoms")
    public List<String> symptoms() {
        return predictionService.getAllSymptoms();
    }

    /** Naive Bayes prediction → specialization → matching doctors (falls back to all doctors). */
    @PostMapping("/predict")
    public ResponseEntity<?> predict(@RequestBody PredictRequest req) {
        List<String> symptoms = req.symptoms();
        if (symptoms == null || symptoms.isEmpty()) {
            return ResponseEntity.badRequest().body(new MessageResponse("Please select at least one symptom."));
        }

        String disease        = predictionService.predictDisease(symptoms);
        String specialization = predictionService.getSpecializationForDisease(disease);

        List<Doctor> doctors = doctorService.getDoctorsBySpecialization(specialization);
        if (doctors.isEmpty()) {
            doctors = doctorService.getAllDoctors();
        }

        return ResponseEntity.ok(new PredictionResponse(disease, specialization,
                doctors.stream().map(DoctorResponse::of).toList(), symptoms));
    }
}
