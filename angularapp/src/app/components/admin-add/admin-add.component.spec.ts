import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { AdminAddComponent } from './admin-add.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { AdminService } from '../../services/admin.service';

describe('AdminAddComponent', () => {
  let component: AdminAddComponent;
  let fixture: ComponentFixture<AdminAddComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdminAddComponent],
      imports: [FormsModule, HttpClientTestingModule], // <-- add this
      providers: [AdminService] // <-- provide the service
    });
    fixture = TestBed.createComponent(AdminAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  fit('Frontend_admin_add_component_should_be_created', () => {
    expect(component).toBeTruthy();
  });

  fit('Frontend_initial_user_values_should_be_empty_or_default', () => {
    expect((component as any).newUser.username).toBe('');
    expect((component as any).newUser.email).toBe('');
    expect((component as any).newUser.password).toBe('');
    expect((component as any).newUser.role).toBe('user');
  });
});
