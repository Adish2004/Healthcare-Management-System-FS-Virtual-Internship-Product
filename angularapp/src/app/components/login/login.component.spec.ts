import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { LoginComponent } from './login.component';
import { Router } from '@angular/router';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { LoginStateService } from '../../services/login-state.service';

class MockRouter {
  navigate(path: string[]) {}
}

class MockLoginStateService {
  setLoginStatus(status: boolean) {}
}

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LoginComponent],
      imports: [ReactiveFormsModule, HttpClientTestingModule],
      providers: [
        { provide: Router, useClass: MockRouter },
        { provide: LoginStateService, useClass: MockLoginStateService }
      ]
    });

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  fit('Frontend_login_component_should_be_created', () => {
    expect(component).toBeTruthy();
  });

  fit('Frontend_form_should_initialize_with_empty_values', () => {
    expect((component as any).loginForm.value.email).toBe('');
    expect((component as any).loginForm.value.password).toBe('');
    expect((component as any).loginForm.value.role).toBe('');
  });

  fit('Frontend_form_should_be_invalid_when_empty', () => {
    (component as any).loginForm.setValue({ email: '', password: '', role: '' });
    expect((component as any).loginForm.invalid).toBeTruthy();
  });
});
