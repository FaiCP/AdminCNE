import { Injectable, inject } from '@angular/core';
import { Router, NavigationEnd, Event } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { filter } from 'rxjs/operators';

export interface BreadcrumbItem {
  label: string;
  path: string;
}

const ROUTE_LABELS: Record<string, string> = {
  'home': 'Dashboard',
  'inventario': 'Inventario',
  'prestamos': 'Préstamos',
  'suministros': 'Suministros',
  'personal': 'Personal',
  'custodio': 'Custodios',
  'historial': 'Historial',
  'reportes': 'Reportes',
  'login': 'Iniciar sesión',
  'index': '',
};

@Injectable({ providedIn: 'root' })
export class BreadcrumbService {
  private router = inject(Router);
  private readonly _breadcrumbs = new BehaviorSubject<BreadcrumbItem[]>([{ label: 'AdminCNE', path: '/home/index' }]);
  readonly breadcrumbs$ = this._breadcrumbs.asObservable();

  constructor() {
    this.router.events.pipe(
      filter((e: Event): e is NavigationEnd => e instanceof NavigationEnd)
    ).subscribe(e => this.buildBreadcrumbs(e.urlAfterRedirects));
  }

  private buildBreadcrumbs(url: string): void {
    const segments = url.split('/').filter(s => s.length > 0);
    const crumbs: BreadcrumbItem[] = [{ label: 'AdminCNE', path: '/home/index' }];
    let currentPath = '';

    for (const segment of segments) {
      currentPath += '/' + segment;
      const label = ROUTE_LABELS[segment] ?? this.capitalize(segment);
      if (label) {
        crumbs.push({ label, path: currentPath });
      }
    }

    this._breadcrumbs.next(crumbs);
  }

  private capitalize(s: string): string {
    return s.charAt(0).toUpperCase() + s.slice(1).replace(/[-_]/g, ' ');
  }
}