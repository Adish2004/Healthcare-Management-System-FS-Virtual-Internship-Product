import { Component } from '@angular/core';
import { AdminService, User } from '../../services/admin.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-add',
  templateUrl: './admin-add.component.html',
  styleUrls: ['./admin-add.component.css']
})
export class AdminAddComponent {
  newUser: User = { username: '', email: '', password: '', role: 'user' };

  constructor(private adminService: AdminService, private router: Router) {}

  addUser() {
    if (!this.newUser.username || !this.newUser.email || !this.newUser.password) {
      alert('❌ Please fill all fields!');
      return;
    }

    this.adminService.addUser(this.newUser).subscribe({
      next: (createdUser) => {
        alert(`✅ User "${createdUser.username}" added successfully!`);
        this.router.navigate(['/admin/list']);
      },
      error: (err) => {
        console.error('Failed to add user', err);
        if (err.status === 409) {
          alert('⚠️ User already exists. Please login.');
        } else {
          alert('❌ Failed to add user.');
        }
      }
    });
  }
}
