import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Patient, PatientService } from '../../services/patient.service';

@Component({
  selector: 'app-patient-add',
  templateUrl: './patients-add.component.html',
  styleUrls: ['./patients-add.component.css']
})
export class PatientsAddComponent {
  newPatient: Patient = {  name: '', age: 0, gender: '', medicalcondition: '' };

  constructor(private patientService: PatientService, private router: Router) {}

  addPatient() {
    
    this.patientService.addPatient(this.newPatient).subscribe({
      next: () => {
        alert('✅ Patient added successfully!');
        this.router.navigate(['/patients']);
      },
      error: (err) => console.error('❌ Add failed', err)
    });
  }
}
