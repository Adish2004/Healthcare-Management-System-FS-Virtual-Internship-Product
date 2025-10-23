import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { of } from 'rxjs';
import { Router } from '@angular/router';
import { AppointmentsAddComponent } from './appointments-add.component';
import { AppointmentService, Appointment } from '../../services/appointment.service';

class MockAppointmentService {
  addAppointment(appointment: Appointment) {
    return of(appointment); // simulate successful addition
  }
}

class MockRouter {
  navigate(path: any) {}
}

describe('AppointmentsAddComponent', () => {
  let component: AppointmentsAddComponent;
  let fixture: ComponentFixture<AppointmentsAddComponent>;
  let appointmentService: AppointmentService;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AppointmentsAddComponent],
      imports: [FormsModule],
      providers: [
        { provide: AppointmentService, useClass: MockAppointmentService },
        { provide: Router, useClass: MockRouter }
      ]
    });
    fixture = TestBed.createComponent(AppointmentsAddComponent);
    component = fixture.componentInstance;
    appointmentService = TestBed.inject(AppointmentService);
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  fit('Frontend_appointment_add_component_should_be_created', () => {
    expect(component).toBeTruthy();
  });

  fit('Frontend_newAppointment_should_initially_be_empty', () => {
    expect((component as any).newAppointment.patientName).toBe('');
    expect((component as any).newAppointment.doctorName).toBe('');
    expect((component as any).newAppointment.date).toBe('');
    expect((component as any).newAppointment.time).toBe('');
    expect((component as any).newAppointment.reason).toBe('');
  });

  fit('Frontend_addAppointment_should_call_service_and_navigate', () => {
    spyOn(router, 'navigate');
    const appointmentData: Appointment = {
      patientName: 'John Doe',
      doctorName: 'Dr. Smith',
      date: '2025-10-01',
      time: '10:00',
      reason: 'Checkup'
    };
    (component as any).newAppointment = appointmentData;
    (component as any).addAppointment();
    expect(router.navigate).toHaveBeenCalledWith(['/appointments']);
  });
});
