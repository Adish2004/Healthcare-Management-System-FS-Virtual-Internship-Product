package com.examly.springapp.controller;

import com.examly.springapp.entity.DoctorsModel;
import com.examly.springapp.service.DoctorsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin(origins = "https://8081-dcebadbaaeaaec335801297bccfaccecfone.premiumproject.examly.io")
public class DoctorsController {

    @Autowired
    private DoctorsService doctorsService;

    @GetMapping("/doctors")
    public ResponseEntity<?> getAllDoctors() {
        try {
            List<DoctorsModel> doctors = doctorsService.getAllDoctors();
            return ResponseEntity.ok(doctors);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error fetching doctors: " + e.getMessage());
        }
    }

    @GetMapping("/doctors/{id}")
    public ResponseEntity<?> getDoctorById(@PathVariable Long id) {
        try {
            DoctorsModel doctor = doctorsService.getDoctorById(id);
            if (doctor != null) {
                return ResponseEntity.ok(doctor);
            } else {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body("Doctor not found with ID: " + id);
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error fetching doctor: " + e.getMessage());
        }
    }

    @PostMapping("/doctors/add")
    public ResponseEntity<?> addDoctor(@RequestBody DoctorsModel doctor) {
        try {
            DoctorsModel created = doctorsService.addDoctor(doctor);
            return ResponseEntity.status(HttpStatus.CREATED).body(created);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error adding doctor: " + e.getMessage());
        }
    }

    @PutMapping("/doctors/edit/{id}")
    public ResponseEntity<?> updateDoctor(@PathVariable Long id, @RequestBody DoctorsModel doctor) {
        try {
            DoctorsModel updated = doctorsService.updateDoctor(id, doctor);
            if (updated != null) {
                return ResponseEntity.ok(updated);
            } else {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body("Doctor not found with ID: " + id);
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error updating doctor: " + e.getMessage());
        }
    }

    @DeleteMapping("/doctors/{id}")
    public ResponseEntity<?> deleteDoctor(@PathVariable Long id) {
        try {
            doctorsService.deleteDoctor(id);
            return ResponseEntity.noContent().build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error deleting doctor: " + e.getMessage());
        }
    }
}
