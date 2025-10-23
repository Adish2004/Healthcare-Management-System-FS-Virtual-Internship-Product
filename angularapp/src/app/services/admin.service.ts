import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface User {
  id?: number;
  username: string;
  email: string;
  password: string;
  role: string; // "user" or "admin"
}

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private apiUrl = 'https://8080-dcebadbaaeaaec335801297bccfaccecfone.premiumproject.examly.io';

  constructor(private http: HttpClient) {}

  // Get all users
  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/admin/list`);
  }

  // Get user by email
  getUserByEmail(email: string): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/admin/list/${email}`);
  }

  // Add new user
  addUser(user: User): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/admin/add`, user);
  }

  // Update user
  updateUser(id: number, user: User): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/admin/edit/${id}`, user);
  }

  // Optional: Delete user (if backend allows, otherwise skip)
  deleteUser(id: number): Observable<any> {
    // Set responseType as 'text' to avoid JSON parse error for empty response
    return this.http.delete(`${this.apiUrl}/admin/list/${id}`, { responseType: 'text' });
  }
}
