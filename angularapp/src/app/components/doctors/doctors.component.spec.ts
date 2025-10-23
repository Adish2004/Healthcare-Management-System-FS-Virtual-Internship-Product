import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { DoctorsComponent } from './doctors.component';
import { DoctorsService, Doctor } from '../../services/doctors.service';
import { RouterTestingModule } from '@angular/router/testing'; // <-- Import this

class MockDoctorsService {
  getAllDoctors() { 
    return of([
      { id: 1, name: 'Dr. A', specialization: 'Cardiology', experience: 5, contact: '123' },
      { id: 2, name: 'Dr. B', specialization: 'Neurology', experience: 7, contact: '456' }
    ]); 
  }
  deleteDoctor(id: number) { return of(null); }
}

describe('DoctorsComponent', () => {
  let component: DoctorsComponent;
  let fixture: ComponentFixture<DoctorsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule], // <-- Add this
      declarations: [DoctorsComponent],
      providers: [
        { provide: DoctorsService, useClass: MockDoctorsService }
      ]
    });

    fixture = TestBed.createComponent(DoctorsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  fit('Frontend_doctor_component_should_be_created', () => {
    expect(component).toBeTruthy();
  });

  fit('Frontend_doctors_list_should_load_multiple_doctors', () => {
    expect((component as any).doctors.length).toBeGreaterThan(1);
  });

  fit('Frontend_doctors_should_have_required_fields', () => {
    const doctor = (component as any).doctors[0];
    expect(doctor.name).toBeDefined();
    expect(doctor.specialization).toBeDefined();
    expect(doctor.experience).toBeDefined();
    expect(doctor.contact).toBeDefined();
  });
});
