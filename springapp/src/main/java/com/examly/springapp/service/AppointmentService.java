package com.examly.springapp.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.examly.springapp.entity.AppointmentModel;
import com.examly.springapp.repository.AppointmentRepository;

import java.util.List;
import java.util.Optional;

@Service
public class AppointmentService {

    @Autowired
    private AppointmentRepository appointmentRepository;

    public List<AppointmentModel> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    public Optional<AppointmentModel> getAppointmentById(Long id) {
        return appointmentRepository.findById(id);
    }    

    public AppointmentModel saveAppointment(AppointmentModel appointment) {
        return appointmentRepository.save(appointment);
    }

    public AppointmentModel updateAppointment(Long id, AppointmentModel updatedAppointment) {
        return appointmentRepository.findById(id).map(app -> {
            app.setPatientName(updatedAppointment.getPatientName());
            app.setDoctorName(updatedAppointment.getDoctorName());
            app.setDate(updatedAppointment.getDate());
            app.setTime(updatedAppointment.getTime());
            app.setReason(updatedAppointment.getReason());
            return appointmentRepository.save(app);
        }).orElse(null);
    }

    public void deleteAppointment(Long id) {
        appointmentRepository.deleteById(id);
    }
}

