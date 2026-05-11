import { TestBed } from '@angular/core/testing';
import { Router, RouterStateSnapshot } from '@angular/router';
import { authGuard } from './auth.guard';
import { StorageService } from '../storage/storage.service';

describe('authGuard', () => {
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

  it('should allow access when token exists', () => {
    storage.setToken('valid-token');
    const result = TestBed.runInInjectionContext(() => authGuard(null as any, null as any));
    expect(result).toBeTrue();
  });

  it('should redirect to login when no token', () => {
    const tree = {} as any;
    router.createUrlTree.and.returnValue(tree);

    const result = TestBed.runInInjectionContext(() => authGuard(null as any, null as any));

    expect(router.createUrlTree).toHaveBeenCalledWith(['/login/index']);
    expect(result).toBe(tree);
  });

  it('should redirect to login when token is empty', () => {
    sessionStorage.setItem('authToken', '   ');
    const tree = {} as any;
    router.createUrlTree.and.returnValue(tree);

    const result = TestBed.runInInjectionContext(() => authGuard(null as any, null as any));

    expect(router.createUrlTree).toHaveBeenCalledWith(['/login/index']);
  });
});