import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { InventoryRepository } from 'src/app/features/inventory/data-access/inventory.repository';
import { SuppliesRepository } from 'src/app/features/supplies/data-access/supplies.repository';
import { GlobalModule } from 'src/app/modules/global/global.module';

@Component({
    selector: 'app-form',
    templateUrl: './form.component.html',
    styleUrls: ['./form.component.scss'],
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [GlobalModule]
})
export class FormComponent implements OnInit {

  CantidadPagina = 1000;
  opcionesFiltradas1: any[] = [];
  EquipoSeleccionado1: string = '';
  opcionesFiltradas2: any[] = [];
  EquipoSeleccionado2: string = '';

  Suministro = {
    id_equipo: '',
    id_equipoAsignado: '',
    tipo_suministro: '',
  };

  Equipos = {
    id_equipo: '',
    nombre_dispositivo: '',
  };

  Hardwares: any[] = [];

  constructor(
    private inventoryRepo: InventoryRepository,
    private suppliesRepo: SuppliesRepository,
    private toastr: ToastrService
  ) { }

  ObtenerHardwares() {
    this.inventoryRepo.getHardwareList({ cantidad: this.CantidadPagina, pagina: 0, busqueda: '' })
      .subscribe({
        next: res => {
          this.Hardwares = res.datos.elementos as any[];
          this.opcionesFiltradas1 = [...this.Hardwares];
          this.opcionesFiltradas2 = [...this.Hardwares];
        },
        error: (e: any) => { this.toastr.error(e?.error?.mensajes?.join(','), 'Error'); }
      });
  }

  Post(Suministro: any) {
    this.suppliesRepo.createSupply(this.Suministro).subscribe({
      next: () => { this.toastr.success("Elemento creado"); },
      error: (e: any) => { this.toastr.error(e?.error?.mensajes?.join(','), 'Error'); }
    });
  }

  filtrarOpciones(event: Event, tipo: string): void {
    const input = event.target as HTMLInputElement;
    const texto = input.value.toLowerCase();

    if (tipo === 'primero') {
      this.opcionesFiltradas1 = this.Hardwares.filter(
        (hardware) =>
          (hardware.idEquipo ?? hardware['id_equipo']).toString().toLowerCase().includes(texto) ||
          (hardware.nombreDispositivo ?? hardware['nombre_dispositivo']).toLowerCase().includes(texto)
      );
    } else if (tipo === 'segundo') {
      this.opcionesFiltradas2 = this.Hardwares.filter(
        (hardware) =>
          (hardware.idEquipo ?? hardware['id_equipo']).toString().toLowerCase().includes(texto) ||
          (hardware.nombreDispositivo ?? hardware['nombre_dispositivo']).toLowerCase().includes(texto)
      );
    }
  }

  onRegister() {
    this.Post(this.Suministro);
  }

  ngOnInit(): void {
    this.ObtenerHardwares();
  }
}