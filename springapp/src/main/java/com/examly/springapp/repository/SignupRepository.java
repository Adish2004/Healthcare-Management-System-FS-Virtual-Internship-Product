package com.examly.springapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.examly.springapp.entity.SignupModel;

public interface SignupRepository extends JpaRepository<SignupModel, Long> {
    SignupModel findByEmail(String email);
    boolean existsByEmail(String email);
}
