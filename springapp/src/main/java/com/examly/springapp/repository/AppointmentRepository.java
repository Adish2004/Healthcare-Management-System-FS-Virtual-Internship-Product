package com.examly.springapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.examly.springapp.entity.AppointmentModel;

public interface AppointmentRepository extends JpaRepository<AppointmentModel, Long> {
    
}

