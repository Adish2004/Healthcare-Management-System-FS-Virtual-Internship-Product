package com.examly.springapp.service;

import com.examly.springapp.entity.DoctorsModel;
import com.examly.springapp.repository.DoctorsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class DoctorsService {

    @Autowired
    private DoctorsRepository doctorsRepository;

    public List<DoctorsModel> getAllDoctors() {
        return doctorsRepository.findAll();
    }

    public DoctorsModel getDoctorById(Long id) {
        return doctorsRepository.findById(id).orElse(null);
    }

    public DoctorsModel addDoctor(DoctorsModel doctor) {
        return doctorsRepository.save(doctor);
    }

    public DoctorsModel updateDoctor(Long id, DoctorsModel updatedDoctor) {
        Optional<DoctorsModel> optionalDoctor = doctorsRepository.findById(id);
        if(optionalDoctor.isPresent()) {
            DoctorsModel doctor = optionalDoctor.get();
            doctor.setName(updatedDoctor.getName());
            doctor.setSpecialization(updatedDoctor.getSpecialization());
            doctor.setExperience(updatedDoctor.getExperience());
            doctor.setContact(updatedDoctor.getContact());
            return doctorsRepository.save(doctor);
        } else {
            return null;
        }
    }

    public void deleteDoctor(Long id) {
        doctorsRepository.deleteById(id);
    }
}
