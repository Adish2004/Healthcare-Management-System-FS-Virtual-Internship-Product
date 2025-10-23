import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AppointmentService, Appointment } from '../../services/appointment.service';

@Component({
  selector: 'app-appointment-edit',
  templateUrl: './appointments-edit.component.html',
  styleUrls: ['./appointments-edit.component.css']
})
export class AppointmentsEditComponent implements OnInit {
  appointment: Appointment = { patientName: '', doctorName: '', date: '', time: '', reason: '' };
  appointmentId!: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private appointmentService: AppointmentService
  ) {}

  ngOnInit() {
    this.appointmentId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadAppointment();
  }

  loadAppointment() {
    this.appointmentService.getAppointmentById(this.appointmentId).subscribe({
      next: (data) => this.appointment = data,
      error: (err) => {
        console.error('Failed to fetch appointment', err);
        alert('❌ Appointment not found');
        this.router.navigate(['/appointments']);
      }
    });
  }

  updateAppointment() {
    this.appointmentService.updateAppointment(this.appointmentId, this.appointment).subscribe({
      next: () => {
        alert('✅ Appointment updated successfully!');
        this.router.navigate(['/appointments']);
      },
      error: (err) => {
        console.error('Failed to update appointment', err);
        alert('❌ Failed to update appointment.');
      }
    });
  }
}
