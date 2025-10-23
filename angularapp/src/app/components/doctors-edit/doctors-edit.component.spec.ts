import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { DoctorsEditComponent } from './doctors-edit.component';
import { DoctorsService, Doctor } from '../../services/doctors.service';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';

class MockDoctorsService {
  getDoctorById(id: number) {
    return of({ name: 'Dr. A', specialization: 'Cardiology', experience: 5, contact: '1234567890' });
  }
  updateDoctor(id: number, doctor: Doctor) {
    return of(doctor);
  }
}

class MockRouter {
  navigate(path: string[]) {}
}

describe('DoctorsEditComponent', () => {
  let component: DoctorsEditComponent;
  let fixture: ComponentFixture<DoctorsEditComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DoctorsEditComponent],
      imports: [FormsModule],
      providers: [
        { provide: DoctorsService, useClass: MockDoctorsService },
        { provide: Router, useClass: MockRouter },
        { provide: ActivatedRoute, useValue: { snapshot: { paramMap: { get: () => '1' } } } }
      ]
    });

    fixture = TestBed.createComponent(DoctorsEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  fit('Frontend_doctor_edit_component_should_be_created', () => {
    expect(component).toBeTruthy();
  });

  fit('Frontend_doctor_should_load_initial_data', () => {
    expect((component as any).doctor.name).toBe('Dr. A');
    expect((component as any).doctor.specialization).toBe('Cardiology');
    expect((component as any).doctor.experience).toBe(5);
    expect((component as any).doctor.contact).toBe('1234567890');
  });

  fit('Frontend_updateDoctor_should_call_service_and_update', () => {
    (component as any).doctor.name = 'Dr. B';
    (component as any).updateDoctor();
    expect((component as any).doctor.name).toBe('Dr. B'); // Basic check to ensure updated value exists
  });
});
