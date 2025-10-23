import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { MedicinesService, Medicine } from './medicines.service';

describe('MedicinesService', () => {
  let service: MedicinesService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [MedicinesService]
    });
    service = TestBed.inject(MedicinesService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  fit('Frontend_medicines_service_should_be_created', () => {
    expect(service).toBeTruthy();
  });

  fit('Frontend_medicines_service_should_fetch_all_medicines', () => {
    const mockMedicines = [
      { id: 1, name: 'Paracetamol', brand: 'MedLife', quantity: 50, price: 10 }
    ];

    (service as any).getAllMedicines().subscribe((medicines: any) => {
      expect(medicines.length).toBe(1);
      expect(medicines[0].name).toBe('Paracetamol');
    });

    const req = httpMock.expectOne(`${service['apiUrl']}/medicines`);
    expect(req.request.method).toBe('GET');
    req.flush(mockMedicines);
  });

  fit('Frontend_medicines_service_should_add_new_medicine', () => {
    const mockMedicine = { name: 'Amoxicillin', brand: 'HealthPlus', quantity: 100, price: 20 };

    (service as any).addMedicine(mockMedicine).subscribe((medicine: any) => {
      expect(medicine.brand).toBe('HealthPlus');
    });

    const req = httpMock.expectOne(`${service['apiUrl']}/medicines/add`);
    expect(req.request.method).toBe('POST');
    req.flush(mockMedicine);
  });
});
