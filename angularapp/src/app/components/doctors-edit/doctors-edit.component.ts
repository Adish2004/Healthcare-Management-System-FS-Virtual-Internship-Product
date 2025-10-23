import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DoctorsService, Doctor } from '../../services/doctors.service';

@Component({
  selector: 'app-doctors-edit',
  templateUrl: './doctors-edit.component.html',
  styleUrls: ['./doctors-edit.component.css']
})
export class DoctorsEditComponent implements OnInit {
  doctor: Doctor = { name: '', specialization: '', experience: 0, contact: '' };
  doctorId: number = 0;

  constructor(private route: ActivatedRoute, private router: Router, private doctorsService: DoctorsService) {}

  ngOnInit(): void {
    this.doctorId = Number(this.route.snapshot.paramMap.get('id'));
    this.doctorsService.getDoctorById(this.doctorId).subscribe({
      next: (data) => this.doctor = data,
      error: (err) => console.error('Failed to load doctor', err)
    });
  }

  updateDoctor() {
    this.doctorsService.updateDoctor(this.doctorId, this.doctor).subscribe({
      next: () => {
        alert(`✅ Doctor updated successfully!`);
        this.router.navigate(['/doctors']);
      },
      error: (err) => {
        console.error('Failed to update doctor', err);
        alert('❌ Failed to update doctor.');
      }
    });
  }
}
