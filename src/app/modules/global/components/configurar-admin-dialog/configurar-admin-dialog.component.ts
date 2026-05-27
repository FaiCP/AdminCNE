import { Component, OnInit, inject, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ToastrService } from 'ngx-toastr';
import { StaffRepository } from 'src/app/features/staff/data-access/staff.repository';
import { Personal } from 'src/app/core/models';

@Component({
  selector: 'app-configurar-admin-dialog',
  templateUrl: './configurar-admin-dialog.component.html',
  styleUrls: ['./configurar-admin-dialog.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressBarModule,
    MatButtonModule,
    MatIconModule,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ConfigurarAdminDialogComponent implements OnInit {
  private staffRepo     = inject(StaffRepository);
  private toastr        = inject(ToastrService);
  dialogRef             = inject(MatDialogRef<ConfigurarAdminDialogComponent>);

  personal: Personal[]       = [];
  filteredPersonal: Personal[] = [];
  selectedId: number | null = null;
  searchText = '';
  loading    = false;
  saving     = false;

  ngOnInit(): void {
    this.loading = true;
    this.staffRepo.getStaffList({ cantidad: 100, pagina: 0, busqueda: '' }).subscribe({
      next: res => {
        this.personal = res.datos.elementos;
        this.filteredPersonal = [...this.personal];
        this.loading = false;
      },
      error: (e: any) => {
        this.toastr.error(e?.error?.mensajes?.join(',') ?? 'Error al cargar personal', 'Error');
        this.loading = false;
      }
    });
  }

  onSearch(): void {
    const q = this.searchText.toLowerCase();
    this.filteredPersonal = this.personal.filter(p =>
      (p.nombre ?? '').toLowerCase().includes(q) ||
      (p.cedula ?? '').toLowerCase().includes(q)
    );
  }

  select(id: number): void {
    this.selectedId = this.selectedId === id ? null : id;
  }

  confirm(): void {
    if (!this.selectedId) return;
    this.saving = true;
    this.staffRepo.assignAdmin(this.selectedId).subscribe({
      next: () => {
        this.toastr.success('Administrador asignado exitosamente');
        this.saving = false;
        this.dialogRef.close(true);
      },
      error: (e: any) => {
        this.toastr.error(e?.error?.mensajes?.join(',') ?? 'Error al asignar administrador', 'Error');
        this.saving = false;
      }
    });
  }

  cancel(): void {
    this.dialogRef.close();
  }
}