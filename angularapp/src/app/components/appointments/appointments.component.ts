import { Component, OnInit } from '@angular/core';
import { AppointmentService, Appointment } from '../../services/appointment.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-appointments',
  templateUrl: './appointments.component.html',
  styleUrls: ['./appointments.component.css']
})
export class AppointmentsComponent implements OnInit {
  appointments: Appointment[] = [];

  constructor(private appointmentService: AppointmentService, private router: Router) {}

  ngOnInit() {
    this.loadAppointments();
  }

  loadAppointments() {
    this.appointmentService.getAllAppointments().subscribe({
      next: (data) => this.appointments = data,
      error: (err) => console.error('Failed to load appointments', err)
    });
  }

  deleteAppointment(id: number) {
      this.appointmentService.deleteAppointment(id).subscribe({
        next: () => {
          alert('✅ Appointment deleted successfully!');
          this.loadAppointments();
        },
        error: (err) => {
          console.error('Failed to delete appointment', err);
          alert('❌ Failed to delete appointment.');
        }
      });
  }
}
