import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PatientsComponent } from './patients.component';
import { PatientService } from '../../services/patient.service';
import { of } from 'rxjs';
import { RouterTestingModule } from '@angular/router/testing';

class MockPatientService {
  getAllPatients() {
    return of([{ id: 1, name: 'John', age: 30, gender: 'Male', medicalcondition: 'Flu' }]);
  }
  deletePatient(id: number) {
    return of({});
  }
}

describe('PatientsComponent', () => {
  let component: PatientsComponent;
  let fixture: ComponentFixture<PatientsComponent>;
  let patientService: PatientService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule], // <-- add this
      declarations: [PatientsComponent],
      providers: [{ provide: PatientService, useClass: MockPatientService }]
    });

    fixture = TestBed.createComponent(PatientsComponent);
    component = fixture.componentInstance;
    patientService = TestBed.inject(PatientService);
    fixture.detectChanges();
  });

  fit('Frontend_patients_component_should_be_created', () => {
    expect(component).toBeTruthy();
  });

  fit('Frontend_loadPatients_should_populate_patients_array', () => {
    (component as any).loadPatients();
    expect((component as any).patients.length).toBeGreaterThan(0);
    expect((component as any).patients[0].name).toBe('John');
  });

  fit('Frontend_deletePatient_should_call_service_and_refresh_list', () => {
    spyOn(window, 'confirm').and.returnValue(true);
    const spyDelete = spyOn(patientService, 'deletePatient').and.callThrough();
    const spyLoad = spyOn((component as any), 'loadPatients').and.callThrough();

    (component as any).deletePatient(1);

    expect(spyDelete).toHaveBeenCalledWith(1);
    expect(spyLoad).toHaveBeenCalled();
  });
});
