import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DoctorsService, Doctor } from '../../services/doctors.service';

@Component({
  selector: 'app-doctors',
  templateUrl: './doctors.component.html',
  styleUrls: ['./doctors.component.css']
})
export class DoctorsComponent implements OnInit {
  doctors: Doctor[] = [];

  constructor(private doctorsService: DoctorsService, private router: Router) {}

  ngOnInit(): void {
    this.loadDoctors();
  }

  loadDoctors() {
    this.doctorsService.getAllDoctors().subscribe({
      next: (data) => this.doctors = data,
      error: (err) => console.error('Failed to load doctors', err)
    });
  }

  deleteDoctor(id: number) {
    if (confirm('Are you sure you want to delete this doctor?')) {
      this.doctorsService.deleteDoctor(id).subscribe({
        next: () => {
          alert('✅ Doctor deleted successfully!');
          this.loadDoctors(); // refresh list
        },
        error: (err) => {
          console.error('Failed to delete doctor', err);
          alert('❌ Failed to delete doctor.');
        }
      });
    }
  }
}
