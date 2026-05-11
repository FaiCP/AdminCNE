import { Component, OnInit, inject } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { StaffRepository } from 'src/app/features/staff/data-access/staff.repository';
import { DepartamentosRepository } from 'src/app/features/departaments/data-access/departamentos.repository';
import { Personal } from 'src/app/core/models';

@Component({
  selector: 'app-configurar-admin-dialog',
  templateUrl: './configurar-admin-dialog.component.html',
  styleUrls: ['./configurar-admin-dialog.component.scss'],
  standalone: false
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