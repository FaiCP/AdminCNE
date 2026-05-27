import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { InventoryRepository } from 'src/app/features/inventory/data-access/inventory.repository';
import { GlobalModule } from 'src/app/modules/global/global.module';

@Component({
    selector: 'app-formkits',
    templateUrl: './formkits.component.html',
    styleUrls: ['./formkits.component.scss'],
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [GlobalModule]
})
export class FormkitsComponent implements OnInit {

  kits = {
    id: '',
    INSUMO: '',
    MODELO: '',
    MARCA: '',
    Serie: '',
    ESTADO: '',
    CANTIDAD: '',
    OBSERVACION: ''
  };

  constructor(
    private inventoryRepo: InventoryRepository,
    private toastr: ToastrService
  ) { }

  Post(Kits: any) {
    this.inventoryRepo.createKit(this.kits as any).subscribe({
      next: () => { this.toastr.success("Elemento creado"); },
      error: (e: any) => { this.toastr.error(e?.error?.mensajes?.join(','), 'Error'); }
    });
  }

  onRegister() {
    this.Post(this.kits);
  }

  ngOnInit(): void { }
}