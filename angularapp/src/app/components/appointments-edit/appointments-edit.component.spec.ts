import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { of } from 'rxjs';
import { Router, ActivatedRoute } from '@angular/router';
import { AppointmentsEditComponent } from './appointments-edit.component';
import { AppointmentService, Appointment } from '../../services/appointment.service';

class MockAppointmentService {
  getAppointmentById(id: number) {
    return of({ patientName: 'John Doe', doctorName: 'Dr. Smith', date: '2025-10-01', time: '10:00', reason: 'Checkup' });
  }
  updateAppointment(id: number, appointment: Appointment) {
    return of(appointment);
  }
}

class MockRouter {
  navigate(path: any) {}
}

class MockActivatedRoute {
  snapshot = {
    paramMap: {
      get: (key: string) => '1'
    }
  };
}

describe('AppointmentsEditComponent', () => {
  let component: AppointmentsEditComponent;
  let fixture: ComponentFixture<AppointmentsEditComponent>;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AppointmentsEditComponent],
      imports: [FormsModule],
      providers: [
        { provide: AppointmentService, useClass: MockAppointmentService },
        { provide: Router, useClass: MockRouter },
        { provide: ActivatedRoute, useClass: MockActivatedRoute }
      ]
    });
    fixture = TestBed.createComponent(AppointmentsEditComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  fit('Frontend_appointment_edit_component_should_be_created', () => {
    expect(component).toBeTruthy();
  });

  fit('Frontend_appointment_should_load_on_init', () => {
    expect((component as any).appointment.patientName).toBe('John Doe');
    expect((component as any).appointment.doctorName).toBe('Dr. Smith');
  });

  fit('Frontend_updateAppointment_should_call_service_and_navigate', () => {
    spyOn(router, 'navigate');
    (component as any).updateAppointment();
    expect(router.navigate).toHaveBeenCalledWith(['/appointments']);
  });
});
