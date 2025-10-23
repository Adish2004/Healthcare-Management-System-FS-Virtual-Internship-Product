import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { PatientService } from './patient.service';

describe('PatientService', () => {
  let service: PatientService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [PatientService]
    });
    service = TestBed.inject(PatientService);
  });

  fit('Frontend_patient_service_should_be_created', () => {
    expect(service).toBeTruthy();
  });

  fit('Frontend_patient_service_should_have_apiUrl_defined', () => {
    expect((service as any).apiUrl).toBeDefined();
  });

  fit('Frontend_patient_service_should_have_getAllPatients_method', () => {
    expect(typeof (service as any).getAllPatients).toBe('function');
  });
});
