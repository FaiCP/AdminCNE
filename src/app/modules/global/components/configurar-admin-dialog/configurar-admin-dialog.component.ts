import { Component, OnInit, inject } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { HttpService } from 'src/app/services/Http.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-configurar-admin-dialog',
  templateUrl: './configurar-admin-dialog.component.html',
  standalone: false
})
export class ConfigurarAdminDialogComponent implements OnInit {
  private httpService = inject(HttpService);
  private toastr      = inject(ToastrService);
  dialogRef           = inject(MatDialogRef<ConfigurarAdminDialogComponent>);

  personal: any[]         = [];
  filteredPersonal: any[] = [];
  selectedId: number | null = null;
  searchText = '';
  loading    = false;
  saving     = false;

  ngOnInit(): void {
    this.loading = true;
    this.httpService.LeerTodo(100, 0, '', 'Personal/LeerTodo').subscribe({
      next: (res: any) => {
        const inner        = res.datos ?? res.data ?? res;
        this.personal      = inner.elementos ?? inner.items ?? [];
        this.filteredPersonal = [...this.personal];
        this.loading       = false;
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
    // Endpoint: PUT /api/Personal/AsignarAdmin/{id}
    this.httpService.Actualizar(this.selectedId, {}, 'personal/AsignarAdmin').subscribe({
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
