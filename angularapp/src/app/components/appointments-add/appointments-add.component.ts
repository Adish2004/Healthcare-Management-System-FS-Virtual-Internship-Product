import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AppointmentService, Appointment } from '../../services/appointment.service';

@Component({
  selector: 'app-appointment-add',
  templateUrl: './appointments-add.component.html',
  styleUrls: ['./appointments-add.component.css']
})
export class AppointmentsAddComponent {
  newAppointment: Appointment = { patientName: '', doctorName: '', date: '', time: '', reason: '' };

  constructor(private appointmentService: AppointmentService, private router: Router) {}

  addAppointment() {
    if (!this.newAppointment.patientName || !this.newAppointment.doctorName) {
      alert('❌ Please fill all required fields');
      return;
    }

    this.appointmentService.addAppointment(this.newAppointment).subscribe({
      next: (created) => {
        alert(`✅ Appointment added for patient ${created.patientName}`);
        this.router.navigate(['/appointments']);
      },
      error: (err) => {
        console.error('Failed to add appointment', err);
        alert('❌ Failed to add appointment.');
      }
    });
  }
}
