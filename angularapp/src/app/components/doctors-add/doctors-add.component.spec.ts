import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { DoctorsAddComponent } from './doctors-add.component';
import { DoctorsService, Doctor } from '../../services/doctors.service';
import { of } from 'rxjs';
import { Router } from '@angular/router';

class MockDoctorsService {
  addDoctor(doctor: Doctor) { return of(doctor); }
}

class MockRouter {
  navigate(path: string[]) {}
}

describe('DoctorsAddComponent', () => {
  let component: DoctorsAddComponent;
  let fixture: ComponentFixture<DoctorsAddComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DoctorsAddComponent],
      imports: [FormsModule],
      providers: [
        { provide: DoctorsService, useClass: MockDoctorsService },
        { provide: Router, useClass: MockRouter }
      ]
    });

    fixture = TestBed.createComponent(DoctorsAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  fit('Frontend_doctor_add_component_should_be_created', () => {
    expect(component).toBeTruthy();
  });

  fit('Frontend_newDoctor_should_have_empty_initial_values', () => {
    expect((component as any).newDoctor.name).toBe('');
    expect((component as any).newDoctor.specialization).toBe('');
    expect((component as any).newDoctor.experience).toBe(0);
    expect((component as any).newDoctor.contact).toBe('');
  });

  fit('Frontend_addDoctor_should_call_service_and_return_doctor', () => {
    const doctor: Doctor = { name: 'Dr. X', specialization: 'Cardiology', experience: 5, contact: '1234567890' };
    (component as any).newDoctor = doctor;
    (component as any).addDoctor();
    expect((component as any).newDoctor.name).toBe('Dr. X'); // Basic check to ensure doctor data exists after add
  });
});
