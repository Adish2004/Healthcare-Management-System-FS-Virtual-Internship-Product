import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { DashboardComponent } from './dashboard.component';
import { PatientService } from '../../services/patient.service';
import { DoctorsService } from '../../services/doctors.service';
import { MedicinesService } from '../../services/medicines.service';
import { AppointmentService } from '../../services/appointment.service';
import { NO_ERRORS_SCHEMA } from '@angular/core'; // <-- Add this

class MockPatientService { getAllPatients() { return of([{}, {}, {}]); } }
class MockDoctorsService { getAllDoctors() { return of([{}, {}]); } }
class MockMedicinesService { getAllMedicines() { return of([{}, {}, {}, {}]); } }
class MockAppointmentService { getAllAppointments() { return of([{}, {}]); } }

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DashboardComponent],
      providers: [
        { provide: PatientService, useClass: MockPatientService },
        { provide: DoctorsService, useClass: MockDoctorsService },
        { provide: MedicinesService, useClass: MockMedicinesService },
        { provide: AppointmentService, useClass: MockAppointmentService }
      ],
      schemas: [NO_ERRORS_SCHEMA] // <-- Add this
    });

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  fit('Frontend_dashboard_component_should_be_created', () => {
    expect(component).toBeTruthy();
  });

  fit('Frontend_totalPatients_should_be_more_than_one', () => {
    expect((component as any).totalPatients).toBeGreaterThan(1);
  });

  fit('Frontend_totalDoctors_should_be_more_than_one', () => {
    expect((component as any).totalDoctors).toBeGreaterThan(1);
  });

  fit('Frontend_totalMedicines_should_be_more_than_one', () => {
    expect((component as any).totalMedicines).toBeGreaterThan(1);
  });

  fit('Frontend_totalAppointments_should_be_more_than_one', () => {
    expect((component as any).totalAppointments).toBeGreaterThan(1);
  });
});
