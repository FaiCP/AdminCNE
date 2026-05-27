import { Injectable, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from './confirm-dialog.component';
import { Observable } from 'rxjs';

export interface ConfirmConfig {
  title?: string;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class ConfirmService {
  private dialog = inject(MatDialog);

  confirm(config: ConfirmConfig): Observable<boolean> {
    const ref = this.dialog.open(ConfirmDialogComponent, {
      data: { title: config.title ?? 'Confirmar acción', message: config.message },
      width: '400px',
      disableClose: true,
    });
    return ref.afterClosed();
  }
}