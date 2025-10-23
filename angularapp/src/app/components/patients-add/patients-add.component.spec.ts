import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PatientsAddComponent } from './patients-add.component';
import { PatientService, Patient } from '../../services/patient.service';
import { of } from 'rxjs';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

class MockPatientService {
  addPatient(patient: Patient) {
    return of(patient);
  }
}

class MockRouter {
  navigate(path: string[]) {}
}

describe('PatientsAddComponent', () => {
  let component: PatientsAddComponent;
  let fixture: ComponentFixture<PatientsAddComponent>;
  let patientService: PatientService;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PatientsAddComponent],
      imports: [FormsModule],
      providers: [
        { provide: PatientService, useClass: MockPatientService },
        { provide: Router, useClass: MockRouter }
      ]
    });
    fixture = TestBed.createComponent(PatientsAddComponent);
    component = fixture.componentInstance;
    patientService = TestBed.inject(PatientService);
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  fit('Frontend_patients_add_component_should_be_created', () => {
    expect(component).toBeTruthy();
  });

  fit('Frontend_addPatient_should_call_service', () => {
    const spyAdd = spyOn(patientService, 'addPatient').and.callThrough();
    const spyNavigate = spyOn(router, 'navigate').and.callThrough();

    (component as any).newPatient = { name: 'Alice', age: 25, gender: 'Female', medicalcondition: 'Flu' };
    (component as any).addPatient();

    expect(spyAdd).toHaveBeenCalledWith((component as any).newPatient);
    expect(spyNavigate).toHaveBeenCalledWith(['/patients']);
  });

  fit('Frontend_newPatient_should_initialize_correctly', () => {
    expect((component as any).newPatient.name).toBe('');
    expect((component as any).newPatient.age).toBe(0);
    expect((component as any).newPatient.gender).toBe('');
    expect((component as any).newPatient.medicalcondition).toBe('');
  });
});
