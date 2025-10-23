import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AdminService, User } from './admin.service';

describe('AdminService', () => {
  let service: AdminService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AdminService]
    });
    service = TestBed.inject(AdminService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  fit('Frontend_Admin_Service_should_be_created', () => {
    expect(service).toBeTruthy();
  });

  fit('Frontend_Admin_Service_should_fetch_all_users', () => {
    const mockUsers = [
      { id: 1, username: 'John', email: 'john@test.com', password: '123', role: 'user' }
    ];

    ((service as any) as any).getAllUsers().subscribe((users: any) => {
      expect(users.length).toBe(1);
      expect(users[0].username).toBe('John');
    });

    
    const req = httpMock.expectOne(`${service['apiUrl']}/admin/list`);
    expect(req.request.method).toBe('GET');
    req.flush(mockUsers);
  });

  fit('Frontend_Admin_Service_should_add_new_user', () => {
    const mockUser = { username: 'Jane', email: 'jane@test.com', password: '123', role: 'admin' };

    (service as any).addUser(mockUser as any).subscribe((user: any) => {
      expect(user.email).toBe('jane@test.com');
    });

    const req = httpMock.expectOne(`${service['apiUrl']}/admin/add`);
    expect(req.request.method).toBe('POST');
    req.flush(mockUser);
  });
});
