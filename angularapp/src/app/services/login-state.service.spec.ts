import { TestBed } from '@angular/core/testing';
import { LoginStateService } from './login-state.service';

describe('LoginStateService', () => {
  let service: LoginStateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LoginStateService);
    localStorage.clear();
  });

  fit('Frontend_loginState_service_should_be_created', () => {
    expect(service).toBeTruthy();
  });

});
