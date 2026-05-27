import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { guestGuard } from './guest.guard';
import { StorageService } from '../storage/storage.service';

describe('guestGuard', () => {
  let storage: StorageService;
  let router: jasmine.SpyObj<Router>;

  beforeEach(() => {
    const routerSpy = jasmine.createSpyObj<Router>('Router', ['createUrlTree']);

    TestBed.configureTestingModule({
      providers: [
        StorageService,
        { provide: Router, useValue: routerSpy },
      ],
    });

    storage = TestBed.inject(StorageService);
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    sessionStorage.clear();
  });

  afterEach(() => {
    sessionStorage.clear();
  });

  it('should allow access when no token exists (guest user)', () => {
    const result = TestBed.runInInjectionContext(() => guestGuard(null as any, null as any));
    expect(result).toBeTrue();
  });

  it('should redirect to home when token exists (authenticated user)', () => {
    storage.setToken('valid-token');
    const tree = {} as any;
    router.createUrlTree.and.returnValue(tree);

    const result = TestBed.runInInjectionContext(() => guestGuard(null as any, null as any));

    expect(router.createUrlTree).toHaveBeenCalledWith(['/home/index']);
    expect(result).toBe(tree);
  });

  it('should allow access when token is empty string', () => {
    sessionStorage.setItem('authToken', '   ');

    const result = TestBed.runInInjectionContext(() => guestGuard(null as any, null as any));
    expect(result).toBeTrue();
  });
});