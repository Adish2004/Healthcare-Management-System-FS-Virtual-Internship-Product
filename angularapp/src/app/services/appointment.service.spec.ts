import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AppointmentService, Appointment } from './appointment.service';

describe('AppointmentService', () => {
  let service: AppointmentService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AppointmentService]
    });
    service = TestBed.inject(AppointmentService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  fit('Frontend_Appointment_Service_should_be_created', () => {
    expect(service).toBeTruthy();
  });

  fit('Frontend_Appointment_Service_should_fetch_all_appointments', () => {
    const mockAppointments = [
      { id: 1, patientName: 'Alice', doctorName: 'Dr. John', date: '2025-10-10', time: '10:00 AM', reason: 'Checkup' }
    ];

    (service as any).getAllAppointments().subscribe((appointments: any) => {
      expect(appointments.length).toBe(1);
      expect(appointments[0].patientName).toBe('Alice');
    });

    const req = httpMock.expectOne(`${service['apiUrl']}`);
    expect(req.request.method).toBe('GET');
    req.flush(mockAppointments);
  });

  fit('Frontend_Appointment_Service_should_add_new_appointment', () => {
    const mockAppointment = { patientName: 'Bob', doctorName: 'Dr. Smith', date: '2025-10-12', time: '2:00 PM', reason: 'Consultation' };

    (service as any).addAppointment(mockAppointment).subscribe((appointment: any) => {
      expect(appointment.doctorName).toBe('Dr. Smith');
    });

    const req = httpMock.expectOne(`${service['apiUrl']}/add`);
    expect(req.request.method).toBe('POST');
    req.flush(mockAppointment);
  });
});
