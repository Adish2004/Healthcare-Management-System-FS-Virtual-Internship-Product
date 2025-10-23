import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { AdminEditComponent } from './admin-edit.component';
import { AdminService } from '../../services/admin.service';
import { ActivatedRoute, Router } from '@angular/router';

class MockAdminService {
  getAllUsers() {
    return of([
      { id: 1, username: 'admin', email: 'admin@test.com', password: '123', role: 'admin' }
    ]);
  }
  updateUser(id: number, user: any) {
    return of(user);
  }
}

describe('AdminEditComponent', () => {
  let component: any;
  let fixture: ComponentFixture<AdminEditComponent>;
  let mockService: any;
  let mockRouter: any;

  beforeEach(() => {
    mockRouter = { navigate: jasmine.createSpy('navigate') };

    TestBed.configureTestingModule({
      declarations: [AdminEditComponent],
      imports: [FormsModule, HttpClientTestingModule],
      providers: [
        { provide: AdminService, useClass: MockAdminService },
        { provide: ActivatedRoute, useValue: { snapshot: { params: { id: 1 } } } },
        { provide: Router, useValue: mockRouter }
      ]
    });

    fixture = TestBed.createComponent(AdminEditComponent);
    component = fixture.componentInstance;
    mockService = TestBed.inject(AdminService);
    fixture.detectChanges();
  });

  fit('Frontend_admin_edit_component_should_be_created', () => {
    expect(component).toBeTruthy();
  });

  fit('Frontend_admin_edit_component_should_fetch_user_on_init', () => {
    spyOn(mockService, 'getAllUsers').and.callThrough();
    (component as any).ngOnInit();
    expect(((mockService as any) as any).getAllUsers).toHaveBeenCalled();
    expect((component as any).user.username).toBe('admin');
  });

  fit('Frontend_admin_edit_component_should_call_updateUser_on_update', () => {
    spyOn(mockService, 'updateUser').and.callThrough();
    (component as any).user = { id: 1, username: 'updatedAdmin', email: 'new@test.com', password: '123', role: 'admin' } as any;
    (component as any).updateUser();
    expect((mockService as any).updateUser).toHaveBeenCalledWith(1, component.user);
  });
});
