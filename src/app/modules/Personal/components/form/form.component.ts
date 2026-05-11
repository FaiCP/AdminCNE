import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { StaffRepository } from 'src/app/features/staff/data-access/staff.repository';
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
  personal = {
    cedula: '',
    nombre: '',
    cargo: ''
  };

  constructor(
    private staffRepo: StaffRepository,
    private toastr: ToastrService
  ) { }

  Post(personal: any) {
    this.staffRepo.createStaff(this.personal).subscribe({
      next: () => { this.toastr.success("Elemento creado"); },
      error: (e: any) => { this.toastr.error(e?.error?.mensajes?.join(','), 'Error'); }
    });
  }

  onRegister() {
    this.Post(this.personal);
  }

  ngOnInit(): void { }
}