import { Component, OnInit, HostListener, inject, ChangeDetectionStrategy } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { CommonModule } from '@angular/common';
import { ConfigurarAdminDialogComponent } from '../configurar-admin-dialog/configurar-admin-dialog.component';
import { BreadcrumbService } from 'src/app/core/breadcrumb/breadcrumb.service';
import { ThemeService } from 'src/app/core/theme/theme.service';

@Component({
  selector: 'app-menu-global',
  templateUrl: './menu-global.component.html',
  styleUrls: ['./menu-global.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatDividerModule,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MenuGlobalComponent implements OnInit {
  protected authService = inject(AuthService);
  private router = inject(Router);
  private dialog = inject(MatDialog);
  private breadcrumbService = inject(BreadcrumbService);
  private themeService = inject(ThemeService);
  readonly breadcrumbs$ = this.breadcrumbService.breadcrumbs$;
  readonly isDark = this.themeService.theme.asReadonly();

  private readonly ConfigurarAdminDialog = ConfigurarAdminDialogComponent;

  sidebarCollapsed = false;
  isMobile = false;

  get userName(): string | null {
    return this.authService.userName();
  }

  ngOnInit(): void {
    this.checkScreenSize();
  }

  @HostListener('window:resize')
  onResize(): void {
    this.checkScreenSize();
  }

  toggleSidebar(): void {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  closeMobileSidebar(): void {
    if (this.isMobile) {
      this.sidebarCollapsed = true;
    }
  }

  openConfigurarAdmin(): void {
    this.dialog.open(this.ConfigurarAdminDialog, { disableClose: true });
  }

  skipToMain(event: Event): void {
    event.preventDefault();
    document.getElementById('main-content')?.focus();
  }

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login/index']);
  }

  toggleTheme(): void {
    this.themeService.toggle();
  }

  private checkScreenSize(): void {
    this.isMobile = window.innerWidth < 768;
    if (this.isMobile || window.innerWidth <= 1024) {
      this.sidebarCollapsed = true;
    } else {
      this.sidebarCollapsed = false;
    }
  }
}