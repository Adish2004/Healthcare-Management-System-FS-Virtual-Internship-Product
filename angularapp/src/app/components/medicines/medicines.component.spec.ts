import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { MedicinesComponent } from './medicines.component';
import { MedicinesService, Medicine } from '../../services/medicines.service';

class MockMedicinesService {
  getAllMedicines() { return of([]); }
  deleteMedicine(id: number) { return of(null); }
}

describe('MedicinesComponent', () => {
  let component: MedicinesComponent;
  let fixture: ComponentFixture<MedicinesComponent>;
  let service: MedicinesService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MedicinesComponent],
      providers: [
        { provide: MedicinesService, useClass: MockMedicinesService }
      ]
    });

    fixture = TestBed.createComponent(MedicinesComponent);
    component = fixture.componentInstance;
    service = TestBed.inject(MedicinesService);
    fixture.detectChanges();
  });

  fit('Frontend_medicine_component_should_be_created', () => {
    expect(component).toBeTruthy();
  });

  fit('Frontend_medicines_list_should_initialize_empty', () => {
    expect((component as any).medicines.length).toBe(0);
  });

  fit('Frontend_loadMedicines_should_call_service', () => {
    const spy = spyOn(service, 'getAllMedicines').and.callThrough();
    (component as any).loadMedicines();
    expect(spy).toHaveBeenCalled();
  });
});
