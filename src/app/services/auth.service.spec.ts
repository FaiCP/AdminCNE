import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AuthService } from './auth.service';
import { StorageService } from '../core/storage/storage.service';
import { ToastrModule, ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';

describe('AuthService', () => {
  let service: AuthService;
  let storage: StorageService;
  let httpMock: HttpTestingController;
  let toastr: jasmine.SpyObj<ToastrService>;

  beforeEach(() => {
    const toastrSpy = jasmine.createSpyObj<ToastrService>('ToastrService', ['warning', 'info', 'error']);

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, ToastrModule.forRoot()],
      providers: [
        StorageService,
        { provide: ToastrService, useValue: toastrSpy },
      ],
    });

    storage = TestBed.inject(StorageService);
    httpMock = TestBed.inject(HttpTestingController);
    toastr = TestBed.inject(ToastrService) as jasmine.SpyObj<ToastrService>;
    sessionStorage.clear();
  });

  afterEach(() => {
    httpMock.verify();
    jasmine.clock().uninstall();
    sessionStorage.clear();
  });

  it('should be created', () => {
    service = TestBed.inject(AuthService);
    expect(service).toBeTruthy();
  });

  it('login should store token and set authenticated', () => {
    service = TestBed.inject(AuthService);
    const mockResponse = {
      datos: { token: 'test-token', nombre: 'Admin User' }
    };

    service.login('admin@test.com', 'password').subscribe(res => {
      expect(res).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/login`);
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);

    expect(storage.getToken()).toBe('test-token');
    expect(storage.getUserName()).toBe('Admin User');
    expect(service.isAuthenticated()).toBeTrue();
    expect(service.userName()).toBe('Admin User');
  });

  it('login should handle response with data wrapper', () => {
    service = TestBed.inject(AuthService);
    const mockResponse = {
      data: { Token: 'tok123', User: { name: 'John' } }
    };

    service.login('user@test.com', 'pass').subscribe();

    const req = httpMock.expectOne(`${environment.apiUrl}/login`);
    req.flush(mockResponse);

    expect(storage.getToken()).toBe('tok123');
  });

  it('login should handle response with direct token', () => {
    service = TestBed.inject(AuthService);
    const mockResponse = { token: 'direct-tok', nombre: 'Direct' };

    service.login('u', 'p').subscribe();

    const req = httpMock.expectOne(`${environment.apiUrl}/login`);
    req.flush(mockResponse);

    expect(storage.getToken()).toBe('direct-tok');
  });

  it('logout should clear storage and set unauthenticated', () => {
    service = TestBed.inject(AuthService);
    storage.setToken('some-token');
    storage.setUserName('User');
    service.login('a', 'b').subscribe();
    const req = httpMock.expectOne(`${environment.apiUrl}/login`);
    req.flush({ datos: { token: 'some-token', nombre: 'User' } });

    service.logout();

    expect(storage.getToken()).toBeNull();
    expect(storage.getUserName()).toBeNull();
    expect(service.isAuthenticated()).toBeFalse();
  });

  it('isAuthenticated should return false when no token', () => {
    service = TestBed.inject(AuthService);
    expect(service.isAuthenticated()).toBeFalse();
  });

  it('isAuthenticated should return true when token was set before service init', () => {
    sessionStorage.setItem('authToken', 'existing-token');
    service = TestBed.inject(AuthService);
    expect(service.isAuthenticated()).toBeTrue();
  });

  it('userName should return stored name after login', () => {
    service = TestBed.inject(AuthService);
    service.login('a', 'b').subscribe();
    const req = httpMock.expectOne(`${environment.apiUrl}/login`);
    req.flush({ datos: { token: 'tok', nombre: 'Alice' } });
    expect(service.userName()).toBe('Alice');
  });

  it('resetInactivityTimer should set timers', () => {
    service = TestBed.inject(AuthService);
    jasmine.clock().install();

    service.resetInactivityTimer();

    jasmine.clock().tick(29 * 60 * 1000);
    expect(toastr.warning).toHaveBeenCalled();

    jasmine.clock().tick(60 * 1000);
    expect(toastr.info).toHaveBeenCalled();
  });
});