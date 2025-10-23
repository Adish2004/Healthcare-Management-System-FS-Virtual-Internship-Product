import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Patient, PatientService } from '../../services/patient.service';

@Component({
  selector: 'app-patient-edit',
  templateUrl: './patients-edit.component.html',
  styleUrls: ['./patients-edit.component.css']
})
export class PatientsEditComponent implements OnInit {
  patient: Patient = {  name: '', age: 0, gender: '', medicalcondition: '' };
  patientId: number = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private patientService: PatientService
  ) {}

  ngOnInit(): void {
    this.patientId = Number(this.route.snapshot.paramMap.get('id'));
    this.patientService.getPatientById(this.patientId).subscribe({
      next: (data) => this.patient = data,
      error: (err) => console.error('❌ Failed to fetch patient', err)
    });
  }

  updatePatient() {
    this.patientService.updatePatient(this.patientId, this.patient).subscribe({
      next: () => {
        alert('✅ Patient updated successfully!');
        this.router.navigate(['/patients']);
      },
      error: (err) => console.error('❌ Update failed', err)
    });
  }
}
