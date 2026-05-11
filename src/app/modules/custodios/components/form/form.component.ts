import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { CustodiansRepository } from 'src/app/features/custodians/data-access/custodians.repository';
import { DepartamentosRepository } from 'src/app/features/departaments/data-access/departamentos.repository';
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

  cont: number = 6;
  Cutodios = {
    nombre: '',
    cargo: '',
    cedula: '',
    id_departamento: '',
  };
  isDeviceLaptopOrComputer = false;

  CantidadPagina = 10;
  numerPagina = 0;
  textBusqueda = '';

  inventario: any[] = [];
  departamentos: any;

  constructor(
    private custodiansRepo: CustodiansRepository,
    private departamentosRepo: DepartamentosRepository,
    private toastr: ToastrService
  ) { }

  Post(Cutodios: any) {
    this.custodiansRepo.createCustodian(this.Cutodios as any).subscribe({
      next: () => { this.toastr.success("Custodio creado"); },
      error: (e: any) => { this.toastr.error(e?.error?.mensajes?.join(','), 'Error'); }
    });
  }

  ObtenerDepartamentos() {
    this.departamentosRepo.getDepartamentosList({ cantidad: 50, pagina: this.numerPagina, busqueda: this.textBusqueda })
      .subscribe({
        next: res => { this.departamentos = res.datos.elementos as any[]; },
        error: (e: any) => { this.toastr.error(e?.error?.mensajes?.join(','), 'Error'); }
      });
  }

  onCustodioChange(_departamentoId: number): void { }

  onRegister() {
    this.Post(this.Cutodios);
  }

  ngOnInit(): void {
    this.ObtenerDepartamentos();
  }
}