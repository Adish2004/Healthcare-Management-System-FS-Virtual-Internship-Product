import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PatientsEditComponent } from './patients-edit.component';
import { PatientService, Patient } from '../../services/patient.service';
import { of } from 'rxjs';
import { Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';

class MockPatientService {
  getPatientById(id: number) {
    return of({ name: 'John', age: 30, gender: 'Male', medicalcondition: 'Flu' });
  }
  updatePatient(id: number, patient: Patient) {
    return of(patient);
  }
}

class MockRouter {
  navigate(path: string[]) {}
}

describe('PatientsEditComponent', () => {
  let component: PatientsEditComponent;
  let fixture: ComponentFixture<PatientsEditComponent>;
  let patientService: PatientService;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PatientsEditComponent],
      imports: [FormsModule],
      providers: [
        { provide: PatientService, useClass: MockPatientService },
        { provide: Router, useClass: MockRouter },
        { provide: ActivatedRoute, useValue: { snapshot: { paramMap: { get: () => '1' } } } }
      ]
    });
    fixture = TestBed.createComponent(PatientsEditComponent);
    component = fixture.componentInstance;
    patientService = TestBed.inject(PatientService);
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  fit('Frontend_patients_edit_component_should_be_created', () => {
    expect(component).toBeTruthy();
  });

  fit('Frontend_updatePatient_should_call_service', () => {
    const spyUpdate = spyOn(patientService, 'updatePatient').and.callThrough();
    const spyNavigate = spyOn(router, 'navigate').and.callThrough();

    (component as any).patient = { name: 'Alice', age: 25, gender: 'Female', medicalcondition: 'Cold' };
    (component as any).updatePatient();

    expect(spyUpdate).toHaveBeenCalledWith((component as any).patientId, (component as any).patient);
    expect(spyNavigate).toHaveBeenCalledWith(['/patients']);
  });

  fit('Frontend_patient_should_initialize_correctly', () => {
    expect((component as any).patient.name).toBe('John');
    expect((component as any).patient.age).toBe(30);
    expect((component as any).patient.gender).toBe('Male');
    expect((component as any).patient.medicalcondition).toBe('Flu');
  });
});
