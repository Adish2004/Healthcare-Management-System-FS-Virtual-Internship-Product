package com.examly.springapp.service;

import com.examly.springapp.entity.MedicinesModel;
import com.examly.springapp.repository.MedicinesRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MedicinesService {

    @Autowired
    private MedicinesRepository medicinesRepository;

    public List<MedicinesModel> getAllMedicines() {
        return medicinesRepository.findAll();
    }

    public MedicinesModel getMedicineById(Long id) {
        return medicinesRepository.findById(id).orElse(null);
    }

    public MedicinesModel addMedicine(MedicinesModel medicine) {
        return medicinesRepository.save(medicine);
    }

    public MedicinesModel updateMedicine(Long id, MedicinesModel updatedMedicine) {
        Optional<MedicinesModel> optionalMedicine = medicinesRepository.findById(id);
        if (optionalMedicine.isPresent()) {
            MedicinesModel medicine = optionalMedicine.get();
            medicine.setName(updatedMedicine.getName());
            medicine.setBrand(updatedMedicine.getBrand());
            medicine.setQuantity(updatedMedicine.getQuantity());
            medicine.setPrice(updatedMedicine.getPrice());
            return medicinesRepository.save(medicine);
        }
        return null;
    }

    public void deleteMedicine(Long id) {
        medicinesRepository.deleteById(id);
    }
}

