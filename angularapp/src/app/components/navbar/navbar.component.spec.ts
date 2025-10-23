import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NavbarComponent } from './navbar.component';
import { Router } from '@angular/router';
import { LoginStateService } from '../../services/login-state.service';
import { of, Subject } from 'rxjs';

class MockRouter {
  navigate(path: string[]) {}
}

class MockLoginStateService {
  private loginStatus = new Subject<boolean>();
  loginStatus$ = this.loginStatus.asObservable();
  setLoginStatus(status: boolean) {
    this.loginStatus.next(status);
  }
}

describe('NavbarComponent', () => {
  let component: NavbarComponent;
  let fixture: ComponentFixture<NavbarComponent>;
  let router: Router;
  let loginState: MockLoginStateService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NavbarComponent],
      providers: [
        { provide: Router, useClass: MockRouter },
        { provide: LoginStateService, useClass: MockLoginStateService }
      ]
    });

    fixture = TestBed.createComponent(NavbarComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    loginState = TestBed.inject(LoginStateService) as unknown as MockLoginStateService;
    fixture.detectChanges();
  });

  fit('Frontend_navbar_component_should_be_created', () => {
    expect(component).toBeTruthy();
  });

  fit('Frontend_logout_should_clear_localStorage_and_navigate', () => {
    localStorage.setItem('currentUser', JSON.stringify({ role: 'user' }));
    localStorage.setItem('isLoggedIn', 'true');
    const spyRouter = spyOn(router, 'navigate');
    (component as any).logout();
    expect(localStorage.getItem('currentUser')).toBeNull();
    expect(localStorage.getItem('isLoggedIn')).toBe('false');
    expect(spyRouter).toHaveBeenCalledWith(['/login']);
  });

  fit('Frontend_login_should_navigate_to_login_page', () => {
    const spyRouter = spyOn(router, 'navigate');
    (component as any).login();
    expect(spyRouter).toHaveBeenCalledWith(['/login']);
  });
});
