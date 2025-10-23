import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { Router } from '@angular/router';
import { AppointmentsComponent } from './appointments.component';
import { AppointmentService, Appointment } from '../../services/appointment.service';

class MockAppointmentService {
  getAllAppointments() {
    return of([]);
  }
  deleteAppointment(id: number) {
    return of({});
  }
}

class MockRouter {
  navigate(path: any) {}
}

describe('AppointmentsComponent', () => {
  let component: AppointmentsComponent;
  let fixture: ComponentFixture<AppointmentsComponent>;
  let appointmentService: AppointmentService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AppointmentsComponent],
      providers: [
        { provide: AppointmentService, useClass: MockAppointmentService },
        { provide: Router, useClass: MockRouter }
      ]
    });
    fixture = TestBed.createComponent(AppointmentsComponent);
    component = fixture.componentInstance;
    appointmentService = TestBed.inject(AppointmentService);
    fixture.detectChanges();
  });

  fit('Frontend_appointment_component_should_be_created', () => {
    expect(component).toBeTruthy();
  });

  fit('Frontend_appointments_should_initially_be_empty', () => {
    expect((component as any).appointments.length).toBe(0);
  });

  fit('Frontend_deleteAppointment_should_call_service', () => {
    spyOn(appointmentService, 'deleteAppointment').and.callThrough();
    (component as any).deleteAppointment(1);
    expect((appointmentService as any).deleteAppointment).toHaveBeenCalledWith(1);
  });
});
