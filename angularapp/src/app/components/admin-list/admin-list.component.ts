import { Component, OnInit } from '@angular/core';
import { AdminService, User } from '../../services/admin.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-list',
  templateUrl: './admin-list.component.html',
  styleUrls: ['./admin-list.component.css']
})
export class AdminListComponent implements OnInit {
  users: User[] = [];

  constructor(private adminService: AdminService, private router: Router) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.adminService.getAllUsers().subscribe({
      next: (users) => this.users = users,
      error: (err) => console.error('Failed to load users', err)
    });
  }

  addUser() {
    this.router.navigate(['/admin/add']);
  }

  editUser(userId: number) {
    this.router.navigate(['/admin/edit', userId]);
  }

  deleteUser(id: number) {
    if (confirm('Are you sure you want to delete this user?')) {
      this.adminService.deleteUser(id).subscribe({
        next: () => {
          alert('✅ User deleted successfully!');
          this.loadUsers(); // refresh the list after deletion
        },
        error: (err) => {
          console.error('Failed to delete user', err);
          alert('❌ Failed to delete user.');
        }
      });
    }
  }
}
