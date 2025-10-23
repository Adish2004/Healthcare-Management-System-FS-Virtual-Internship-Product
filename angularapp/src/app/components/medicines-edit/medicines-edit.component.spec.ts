import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { MedicinesEditComponent } from './medicines-edit.component';
import { MedicinesService, Medicine } from '../../services/medicines.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms'; // <-- Import FormsModule

class MockMedicinesService {
  getMedicineById(id: number) {
    return of({ name: 'Paracetamol', brand: 'XYZ', quantity: 10, price: 50 });
  }
  updateMedicine(id: number, medicine: Medicine) {
    return of(medicine);
  }
}

class MockRouter {
  navigate(path: string[]) {}
}

class MockActivatedRoute {
  snapshot = { paramMap: { get: () => '1' } };
}

describe('MedicinesEditComponent', () => {
  let component: MedicinesEditComponent;
  let fixture: ComponentFixture<MedicinesEditComponent>;
  let service: MedicinesService;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FormsModule], // <-- Add this
      declarations: [MedicinesEditComponent],
      providers: [
        { provide: MedicinesService, useClass: MockMedicinesService },
        { provide: Router, useClass: MockRouter },
        { provide: ActivatedRoute, useClass: MockActivatedRoute }
      ]
    });

    fixture = TestBed.createComponent(MedicinesEditComponent);
    component = fixture.componentInstance;
    service = TestBed.inject(MedicinesService);
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  fit('Frontend_medicine_edit_component_should_be_created', () => {
    expect(component).toBeTruthy();
  });

  fit('Frontend_medicine_should_initialize_from_service', () => {
    expect((component as any).medicine).toEqual({ name: 'Paracetamol', brand: 'XYZ', quantity: 10, price: 50 });
  });

  fit('Frontend_updateMedicine_should_call_service_and_navigate', () => {
    const spyService = spyOn(service, 'updateMedicine').and.callThrough();
    const spyRouter = spyOn(router, 'navigate');
    (component as any).updateMedicine();
    expect(spyService).toHaveBeenCalledWith(component.medicineId, (component as any).medicine);
    expect(spyRouter).toHaveBeenCalledWith(['/medicines']);
  });
});
