package com.examly.springapp.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.examly.springapp.entity.SignupModel;
import com.examly.springapp.service.SignupService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.List;

@RestController
@CrossOrigin(origins = "https://8081-dcebadbaaeaaec335801297bccfaccecfone.premiumproject.examly.io")
public class SignupController {

    @Autowired
    private SignupService signupService;

    @PostMapping("/admin/add")
    public ResponseEntity<?> addUser(@RequestBody SignupModel user) {
        try {
            if (signupService.existsByEmail(user.getEmail())) {
                return ResponseEntity.status(HttpStatus.CONFLICT)
                        .body("User already exists!");
            }
            SignupModel createdUser = signupService.saveUser(user);
            return ResponseEntity.status(HttpStatus.CREATED).body(createdUser);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error creating user: " + e.getMessage());
        }
    }

    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody SignupModel user) {
        try {
            return signupService.login(user.getEmail(), user.getPassword(), user.getRole());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Login failed: " + e.getMessage());
        }
    }

    @GetMapping("/admin/list")
    public ResponseEntity<?> getAllUsers() {
        try {
            List<SignupModel> users = signupService.getAllUsers();
            return ResponseEntity.ok(users);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error fetching users: " + e.getMessage());
        }
    }

    @GetMapping("/admin/list/{email}")
    public ResponseEntity<?> getUserByEmail(@PathVariable String email) {
        try {
            SignupModel user = signupService.getUserByEmail(email);
            if (user != null) {
                return ResponseEntity.ok(user);
            } else {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body("User not found with email: " + email);
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error fetching user: " + e.getMessage());
        }
    }

    @PutMapping("/admin/edit/{id}")
    public ResponseEntity<?> updateProfile(@PathVariable Long id, @RequestBody SignupModel updatedUser) {
        try {
            SignupModel updated = signupService.updateProfile(id, updatedUser);
            if (updated != null) {
                return ResponseEntity.ok(updated);
            } else {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body("User not found with ID: " + id);
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error updating user: " + e.getMessage());
        }
    }

    @DeleteMapping("/admin/list/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        try {
            signupService.deleteUser(id);
            return ResponseEntity.noContent().build(); // 204 No Content
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error deleting user: " + e.getMessage());
        }
    }
}
