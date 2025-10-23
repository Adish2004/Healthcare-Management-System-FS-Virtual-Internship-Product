import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { DoctorsService, Doctor } from './doctors.service';

describe('DoctorsService', () => {
  let service: DoctorsService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [DoctorsService]
    });
    service = TestBed.inject(DoctorsService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  fit('Frontend_doctors_service_should_be_created', () => {
    expect(service).toBeTruthy();
  });

  fit('Frontend_doctors_service_should_fetch_all_doctors', () => {
    const mockDoctors = [
      { name: 'Dr. Alice', specialization: 'Cardiology', experience: 10, contact: 'alice@hospital.com' }
    ];

    (service as any).getAllDoctors().subscribe((doctors: any) => {
      expect(doctors.length).toBe(1);
      expect(doctors[0].name).toBe('Dr. Alice');
    });

    const req = httpMock.expectOne(`${service['apiUrl']}/doctors`);
    expect(req.request.method).toBe('GET');
    req.flush(mockDoctors);
  });

  fit('Frontend_doctors_service_should_add_new_doctor', () => {
    const mockDoctor = { name: 'Dr. Bob', specialization: 'Neurology', experience: 8, contact: 'bob@hospital.com' };

    (service as any).addDoctor(mockDoctor).subscribe((doctor: any) => {
      expect(doctor.specialization).toBe('Neurology');
    });

    const req = httpMock.expectOne(`${service['apiUrl']}/doctors/add`);
    expect(req.request.method).toBe('POST');
    req.flush(mockDoctor);
  });
});
