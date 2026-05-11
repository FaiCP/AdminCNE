import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { InventoryRepository } from 'src/app/features/inventory/data-access/inventory.repository';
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

  ingreso = {
    ubicacion: '',
    descripcion: '',
    nombre_dispositivo: '',
    marca: '',
    modelo: '',
    codigo_cne: '',
    id_equipo: '',
    estado: '',
    ram: '',
    rom: '',
    procesador: '',
    valor: ''
  };
  isDeviceLaptopOrComputer = false;
  isIdKits = false;

  CantidadPagina = 10;
  numerPagina = 0;
  textBusqueda = '';

  inventario: any[] = [];

  constructor(
    private inventoryRepo: InventoryRepository,
    private toastr: ToastrService
  ) { }

  ObtenerInventario() {
    this.inventoryRepo.getHardwareList({ cantidad: this.CantidadPagina, pagina: this.numerPagina, busqueda: this.textBusqueda })
      .subscribe({
        next: res => { this.inventario = res.datos.elementos as any[]; },
        error: (e: any) => { this.toastr.error(e?.error?.mensajes?.join(','), 'Error'); }
      });
  }

  Post(ingreso: any) {
    this.inventoryRepo.createHardware(this.ingreso as any).subscribe({
      next: () => { this.toastr.success("Elemento creado"); },
      error: (e: any) => { this.toastr.error(e?.error?.mensajes?.join(','), 'Error'); }
    });
  }

  onRegister() {
    this.Post(this.ingreso);
    this.ObtenerInventario();
  }

  onDeviceChange(value: string) {
    const validDevices = ['computadora', 'laptop', 'cpu', 'computadora portatil'];
    this.isDeviceLaptopOrComputer = validDevices.includes(value.toLowerCase());
  }

  onIdChange(value: string) {
    const regex = /^KITS\d+$/;
    this.isIdKits = regex.test(value);
  }

  ngOnInit(): void { }
}