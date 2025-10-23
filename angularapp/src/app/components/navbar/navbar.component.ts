import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoginStateService } from '../../services/login-state.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  isLoggedIn: boolean = false;
  userRole: string = ''; // 'user' or 'admin'

  constructor(private router: Router, private loginState: LoginStateService) {}

  ngOnInit() {
    // Subscribe to login state
    this.loginState.loginStatus$.subscribe(status => {
      this.isLoggedIn = status;
      this.loadUserRole();
    });

    // Initial login status
    this.isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (this.isLoggedIn) this.loadUserRole();
  }

  loadUserRole() {
    const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
    this.userRole = user.role || '';
  }

  logout() {
    localStorage.removeItem('currentUser');
    localStorage.setItem('isLoggedIn', 'false');
    this.userRole = '';
    this.loginState.setLoginStatus(false);
    this.router.navigate(['/login']);
  }

  login() {
    this.router.navigate(['/login']);
  }
}
