import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginStateService {
  private loginStatus = new Subject<boolean>();
  loginStatus$ = this.loginStatus.asObservable();

  constructor() {
    // Initialize from localStorage
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    this.loginStatus.next(isLoggedIn);
  }

  setLoginStatus(status: boolean) {
    localStorage.setItem('isLoggedIn', status ? 'true' : 'false');
    this.loginStatus.next(status);
  }
}
