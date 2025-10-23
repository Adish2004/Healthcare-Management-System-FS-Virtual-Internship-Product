import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DoctorsService, Doctor } from '../../services/doctors.service';

@Component({
  selector: 'app-doctors-add',
  templateUrl: './doctors-add.component.html',
  styleUrls: ['./doctors-add.component.css']
})
export class DoctorsAddComponent {
  newDoctor: Doctor = {
    name: '',
    specialization: '',
    experience: 0,
    contact: ''
  };

  constructor(private doctorsService: DoctorsService, private router: Router) {}

  addDoctor() {
    this.doctorsService.addDoctor(this.newDoctor).subscribe({
      next: (doctor) => {
        alert(`✅ Doctor "${doctor.name}" added successfully!`);
        this.router.navigate(['/doctors']);
      },
      error: (err) => {
        console.error('Failed to add doctor', err);
        alert('❌ Failed to add doctor.');
      }
    });
  }
}
