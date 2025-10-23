import { Component, OnInit } from '@angular/core';
import { AdminService, User } from '../../services/admin.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-admin-edit',
  templateUrl: './admin-edit.component.html',
  styleUrls: ['./admin-edit.component.css']
})
export class AdminEditComponent implements OnInit {
  user: User = { username: '', email: '', password: '', role: 'user' };
  userId!: number;

  constructor(
    private adminService: AdminService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.userId = +this.route.snapshot.params['id'];

    // Fetch single user by ID
    this.adminService.getAllUsers().subscribe({  // Optional: replace with getUserByEmail or new getUserById
      next: users => {
        const found = users.find(u => u.id === this.userId);
        if (found) this.user = found;
      },
      error: (err) => console.error('Failed to fetch user', err)
    });
  }

  updateUser() {
    this.adminService.updateUser(this.userId, this.user).subscribe({
      next: (updatedUser) => {
        // Alert after successful update
        alert(`✅ User "${updatedUser.username}" updated successfully!`);
        this.router.navigate(['/admin/list']);
      },
      error: (err) => {
        console.error('Failed to update user', err);
        alert('❌ Failed to update user');
      }
    });
  }
}
