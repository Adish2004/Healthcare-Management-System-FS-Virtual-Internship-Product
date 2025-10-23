import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { AdminListComponent } from './admin-list.component';
import { AdminService, User } from '../../services/admin.service';

class MockAdminService {
  getAllUsers() {
    return of([]);
  }
  deleteUser(id: number) {
    return of({});
  }
}

class MockRouter {
  navigate(path: any) {}
}

describe('AdminListComponent', () => {
  let component: AdminListComponent;
  let fixture: ComponentFixture<AdminListComponent>;
  let adminService: AdminService;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdminListComponent],
      imports: [FormsModule],
      providers: [
        { provide: AdminService, useClass: MockAdminService },
        { provide: Router, useClass: MockRouter }
      ]
    });
    fixture = TestBed.createComponent(AdminListComponent);
    component = fixture.componentInstance;
    adminService = TestBed.inject(AdminService);
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  fit('Frontend_admin_listcomponent_should_be_created', () => {
    expect(component).toBeTruthy();
  });

  fit('Frontend_users_should_initially_be_empty', () => {
    expect((component as any).users.length).toBe(0);
  });

  fit('Frontend_addUser_should_call_router_navigate', () => {
    spyOn(router, 'navigate');
    (component as any).addUser();
    expect(router.navigate).toHaveBeenCalledWith(['/admin/add']);
  });
});
