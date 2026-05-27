import { Component, OnInit, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { GlobalModule } from 'src/app/modules/global/global.module';
import { CustodiansRepository } from 'src/app/features/custodians/data-access/custodians.repository';
import { LoansRepository } from 'src/app/features/loans/data-access/loans.repository';
import { InventoryRepository } from 'src/app/features/inventory/data-access/inventory.repository';
import { DepartamentosRepository } from 'src/app/features/departaments/data-access/departamentos.repository';
import { Hardware, Kit, Custodio } from 'src/app/core/models';

@Component({
    selector: 'app-form',
    templateUrl: './form.component.html',
    styleUrls: ['./form.component.scss'],
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [GlobalModule]
})
export class FormComponent implements OnInit {

  prestamo = {
    id_equipo: '',
    id_custodio: '',
  };

  Activo = {
    id: '',
    id_equipo: '',
    nombre_dispositivo: '',
  };

  custodio = {
    id: '',
    cedula_empleado: '',
    cargo_empleado: '',
    nombre_empleado: '',
    departamento: '',
  };

  dataSource = new MatTableDataSource<any>([]); 
  dataSource1 = new MatTableDataSource<Kit>([]);
  dataSource2 = new MatTableDataSource<any>([]);
  tamanioPaginaOptions: number[]=[1,5];
  filterText: string = ''; 
  cantidadTotalE = 0;
  cantidadTotal = 0;
  CantidadPagina = 5;
  numerPagina = 0;
  id_departamento = '';

  displayedColumns1: string[] = [];
  displayedColumns: string[] = [];
  selectedItems: any[] = [];
  selecteIds: number[] = [];
  departamentos: any[] = [];
  activos: any[] = [];
  filteredActivos: any[] = [];
  custodios: Custodio[] = [];
  textBusqueda = '';
  searchActivo: string = ''; 

  @ViewChild(MatPaginator, { static: true }) paginator!: MatPaginator;

  constructor(
    private custodiansRepo: CustodiansRepository,
    private loansRepo: LoansRepository,
    private inventoryRepo: InventoryRepository,
    private departamentosRepo: DepartamentosRepository,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.displayedColumns = ['nombre_dispositivo','haedware.marca','haedware.modelo',
      'haedware.codigo_cne', 'id_equipo','select'];
    this.displayedColumns1 = ['numero','INSUMO','MODELO','MARCA', 'SERIE','ESTADO', 'CANTIDAD','OBSERVACION','select'];
    this.ObtenerDepartamentos();
    this.ObtenerHardwares();
    this.ObtenerCustodios();
    this.ObtenerKits();
    this.ObtenerElementos();
  }

  ObtenerCustodios(): void {
    this.custodiansRepo.getCustodiansList({ cantidad: 50, pagina: this.numerPagina, busqueda: this.textBusqueda })
      .subscribe({
        next: res => { this.custodios = res.datos.elementos; },
        error: (e: any) => { this.toastr.error(e?.error?.mensajes?.join(','), 'Error'); }
      });
  }

  onCustodioChange(custodioId: number): void {
    const selected = this.custodios.find(c => c.id === custodioId);
    if (!selected) return;
    const depNombre = selected.departamento;
    const dep = this.departamentos.find(d =>
      (d.nombre ?? '').toLowerCase() === (depNombre ?? '').toLowerCase()
    );
    if (dep) this.id_departamento = dep.id;
  }

  ObtenerDepartamentos(): void {
    this.departamentosRepo.getDepartamentosList({ cantidad: 50, pagina: this.numerPagina, busqueda: this.textBusqueda })
      .subscribe({
        next: res => { this.departamentos = res.datos.elementos as any[]; },
        error: (e: any) => { this.toastr.error(e?.error?.mensajes?.join(','), 'Error'); }
      });
  }

  ObtenerKits(): void {
    this.inventoryRepo.getKitsList({ cantidad: this.CantidadPagina, pagina: this.numerPagina, busqueda: this.textBusqueda })
      .subscribe({
        next: res => {
          this.dataSource1.data = res.datos.elementos;
          this.cantidadTotalE = res.datos.cantidadTotal;
        },
        error: (e: any) => { this.toastr.error(e?.error?.mensajes?.join(','), 'Error'); }
      });
  }

  ObtenerHardwares(): void {
    this.inventoryRepo.getHardwareList({ cantidad: this.CantidadPagina, pagina: this.numerPagina, busqueda: this.textBusqueda })
      .subscribe({
        next: res => {
          this.dataSource.data = res.datos.elementos as any[];
          this.cantidadTotal = res.datos.cantidadTotal;
        },
        error: (e: any) => { this.toastr.error(e?.error?.mensajes?.join(','), 'Error'); }
      });
  }

  ObtenerElementos(): void {
    this.loansRepo.getLoansList({ cantidad: this.CantidadPagina, pagina: this.numerPagina, busqueda: this.textBusqueda })
      .subscribe({
        next: res => { this.dataSource2.data = res.datos.elementos as any[]; },
        error: (e: any) => { this.toastr.error(e?.error?.mensajes?.join(','), 'Error'); }
      });
  }

  onCheckboxChange(element: any, isChecked: boolean): void {
    const idEquipo = element.idEquipo ?? element['id_equipo'];
    const equipo = this.dataSource.data.find((e: any) => (e.idEquipo ?? e['id_equipo']) === idEquipo);
    const estaPrestado = !!( equipo?.nombreCustodio ?? equipo?.nombreCustodio1 )?.trim();

    if (isChecked) {
      if (estaPrestado) {
        this.toastr.warning(`El equipo ${idEquipo} ya se encuentra prestado.`, 'Advertencia');
        return;
      }
      if (!this.selectedItems.includes(idEquipo)) {
        this.selectedItems.push(idEquipo);
      }
    } else {
      this.selectedItems = this.selectedItems.filter(id => id !== idEquipo);
    }
  }

  cambiarPagina(event: any) {
    this.numerPagina = event.pageIndex;
    this.cantidadTotal = event.length;
    this.ObtenerHardwares();
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    this.textBusqueda = filterValue;
    this.numerPagina = 0;
    if (this.paginator) { this.paginator.firstPage(); }
    this.ObtenerHardwares();
  }

  Post(prestamo: any) {
    const registros = this.selectedItems.map(idEquipo => ({
      IdEquipo: idEquipo,
      IdCustodio: prestamo.id_custodio
    }));
    if (registros.length === 0) {
      this.toastr.warning("No se puede crear elementos: la lista de registros está vacía");
      return; 
    }
    this.loansRepo.createLoan(registros).subscribe({
      next: (res: any) => {
        if (res.datos) {
          this.selecteIds = res.datos;
          this.toastr.success("Elementos creados exitosamente");
          this.enviarActa();
        } else {
          this.toastr.warning("No se recibieron IDs de los elementos creados");
        }
      },
      error: (error: any) => {
        const mensaje = error?.error?.mensajesErrors?.[0] || 'Ocurrió un error inesperado.';
        this.toastr.error(mensaje, 'Error en creacion del Prestamo:');
      }
    });
  }

  enviarActa(): void {
    this.loansRepo.getActaPdf(this.selecteIds).subscribe({
      next: b => this.loansRepo.triggerDownload(b, 'Acta_Prestamo', 'pdf'),
      error: () => this.toastr.error('Error al generar el acta')
    });
  }

  onRegister() {
    this.prestamo.id_equipo = this.selectedItems.join(',');
    this.Post(this.prestamo);
  }

  trackById(_: number, item: any): any { return item.id ?? _; }
}