import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { MedicinesAddComponent } from './medicines-add.component';
import { MedicinesService, Medicine } from '../../services/medicines.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms'; // <-- Import FormsModule

class MockMedicinesService {
  addMedicine(medicine: Medicine) {
    return of(medicine);
  }
}

class MockRouter {
  navigate(path: string[]) { }
}

describe('MedicinesAddComponent', () => {
  let component: MedicinesAddComponent;
  let fixture: ComponentFixture<MedicinesAddComponent>;
  let service: MedicinesService;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FormsModule], // <-- Add FormsModule here
      declarations: [MedicinesAddComponent],
      providers: [
        { provide: MedicinesService, useClass: MockMedicinesService },
        { provide: Router, useClass: MockRouter }
      ]
    });

    fixture = TestBed.createComponent(MedicinesAddComponent);
    component = fixture.componentInstance;
    service = TestBed.inject(MedicinesService);
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  fit('Frontend_medicine_add_component_should_be_created', () => {
    expect(component).toBeTruthy();
  });

  fit('Frontend_newMedicine_should_initialize_empty', () => {
    expect((component as any).newMedicine).toEqual({ name: '', brand: '', quantity: 0, price: 0 });
  });

  fit('Frontend_addMedicine_should_call_service_and_navigate', () => {
    const spyService = spyOn(service, 'addMedicine').and.callThrough();
    const spyRouter = spyOn(router, 'navigate');
    (component as any).addMedicine();
    expect(spyService).toHaveBeenCalledWith((component as any).newMedicine);
    expect(spyRouter).toHaveBeenCalledWith(['/medicines']);
  });
});
