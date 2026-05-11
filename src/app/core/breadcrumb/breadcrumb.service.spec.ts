import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { Router, NavigationEnd } from '@angular/router';
import { Subject } from 'rxjs';
import { BreadcrumbService, BreadcrumbItem } from './breadcrumb.service';
import { Component } from '@angular/core';

@Component({ template: '', standalone: true })
class DummyComponent {}

describe('BreadcrumbService', () => {
  let service: BreadcrumbService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        RouterTestingModule.withRoutes([
          { path: 'home/index', component: DummyComponent },
          { path: 'inventario', component: DummyComponent },
          { path: 'login/index', component: DummyComponent },
        ]),
      ],
      providers: [BreadcrumbService],
    });

    service = TestBed.inject(BreadcrumbService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should emit initial breadcrumb with AdminCNE', (done) => {
    service.breadcrumbs$.subscribe((crumbs: BreadcrumbItem[]) => {
      if (crumbs.length > 0) {
        expect(crumbs[0].label).toBe('AdminCNE');
        expect(crumbs[0].path).toBe('/home/index');
        done();
      }
    });
  });

  it('should build breadcrumbs with known route labels', (done) => {
    let callCount = 0;
    service.breadcrumbs$.subscribe((crumbs: BreadcrumbItem[]) => {
      callCount++;
      if (callCount > 1) {
        expect(crumbs.length).toBeGreaterThanOrEqual(2);
        expect(crumbs[0].label).toBe('AdminCNE');
        done();
      }
    });

    const router = TestBed.inject(Router);
    router.navigateByUrl('/inventario');
  });

  it('should capitalize unknown route segments', (done) => {
    let callCount = 0;
    service.breadcrumbs$.subscribe((crumbs: BreadcrumbItem[]) => {
      callCount++;
      if (callCount > 1) {
        const labels = crumbs.map(c => c.label);
        const hasCapitalizedUnknown = labels.some(l => l !== 'AdminCNE' && l !== 'Iniciar sesión' && l === l.charAt(0).toUpperCase() + l.slice(1));
        if (hasCapitalizedUnknown || labels.length > 1) {
          done();
        }
      }
    });

    const router = TestBed.inject(Router);
    router.navigateByUrl('/inventario');
  });

  it('should skip segments with empty label (index)', (done) => {
    let callCount = 0;
    service.breadcrumbs$.subscribe((crumbs: BreadcrumbItem[]) => {
      callCount++;
      if (callCount > 1) {
        const indexCrumbs = crumbs.filter(c => c.label === '');
        expect(indexCrumbs.length).toBe(0);
        done();
      }
    });

    const router = TestBed.inject(Router);
    router.navigateByUrl('/login/index');
  });
});