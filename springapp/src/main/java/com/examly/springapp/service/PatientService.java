package com.examly.springapp.service;

import com.examly.springapp.entity.PatientModel;
import java.util.List;
import org.springframework.stereotype.Service;
import com.examly.springapp.repository.PatientRepository;

@Service
public class PatientService {

    private final PatientRepository patientRepository;

    public PatientService(PatientRepository patientRepository) {
        this.patientRepository = patientRepository;
    }

    public List<PatientModel> getAllPatients() {
        return patientRepository.findAll();
    }

    public PatientModel getPatientById(Long id) {
        return patientRepository.findById(id).orElse(null);
    }

    public PatientModel addPatient(PatientModel patient) {
        return patientRepository.save(patient);
    }

    public PatientModel updatePatient(Long id, PatientModel updatedPatient) {
        return patientRepository.findById(id).map(patient -> {
            patient.setName(updatedPatient.getName());
            patient.setAge(updatedPatient.getAge());
            patient.setGender(updatedPatient.getGender());
            patient.setMedicalcondition(updatedPatient.getMedicalcondition());
            return patientRepository.save(patient);
        }).orElse(null);
    }

    public void deletePatient(Long id) {
        patientRepository.deleteById(id);
    }
}

