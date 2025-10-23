package com.examly.springapp.controller;

import com.examly.springapp.entity.MedicinesModel;
import com.examly.springapp.service.MedicinesService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "https://8081-dcebadbaaeaaec335801297bccfaccecfone.premiumproject.examly.io")
public class MedicinesController {

    @Autowired
    private MedicinesService medicinesService;

    @GetMapping("/medicines")
    public ResponseEntity<?> getAllMedicines() {
        try {
            List<MedicinesModel> medicines = medicinesService.getAllMedicines();
            return ResponseEntity.ok(medicines);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error fetching medicines: " + e.getMessage());
        }
    }

    @GetMapping("/medicines/{id}")
    public ResponseEntity<?> getMedicineById(@PathVariable Long id) {
        try {
            MedicinesModel medicine = medicinesService.getMedicineById(id);
            if (medicine != null) {
                return ResponseEntity.ok(medicine);
            } else {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body("Medicine not found with ID: " + id);
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error fetching medicine: " + e.getMessage());
        }
    }

    @PostMapping("/medicines/add")
    public ResponseEntity<?> addMedicine(@RequestBody MedicinesModel medicine) {
        try {
            MedicinesModel created = medicinesService.addMedicine(medicine);
            return ResponseEntity.status(HttpStatus.CREATED).body(created);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error adding medicine: " + e.getMessage());
        }
    }

    @PutMapping("/medicines/edit/{id}")
    public ResponseEntity<?> updateMedicine(@PathVariable Long id, @RequestBody MedicinesModel medicine) {
        try {
            MedicinesModel updated = medicinesService.updateMedicine(id, medicine);
            if (updated != null) {
                return ResponseEntity.ok(updated);
            } else {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body("Medicine not found with ID: " + id);
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error updating medicine: " + e.getMessage());
        }
    }

    @DeleteMapping("/medicines/{id}")
    public ResponseEntity<?> deleteMedicine(@PathVariable Long id) {
        try {
            medicinesService.deleteMedicine(id);
            return ResponseEntity.noContent().build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error deleting medicine: " + e.getMessage());
        }
    }
}
