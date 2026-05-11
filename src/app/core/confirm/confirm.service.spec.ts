import { TestBed } from '@angular/core/testing';
import { ConfirmService, ConfirmConfig } from './confirm.service';
import { ConfirmDialogComponent, ConfirmData } from './confirm-dialog.component';
import { MatDialogModule, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { OverlayModule } from '@angular/cdk/overlay';
import { of } from 'rxjs';

describe('ConfirmService', () => {
  let service: ConfirmService;
  let dialog: jasmine.SpyObj<MatDialog>;

  beforeEach(() => {
    const dialogSpy = jasmine.createSpyObj<MatDialog>('MatDialog', ['open']);

    TestBed.configureTestingModule({
      imports: [MatDialogModule, BrowserAnimationsModule, OverlayModule],
      providers: [
        ConfirmService,
        { provide: MatDialog, useValue: dialogSpy },
      ],
    });

    service = TestBed.inject(ConfirmService);
    dialog = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('confirm should open dialog with default title and return observable', () => {
    const afterClosed$ = of(true);
    const mockRef = { afterClosed: () => afterClosed$ } as any;
    dialog.open.and.returnValue(mockRef);

    const config: ConfirmConfig = { message: '¿Eliminar registro?' };
    let result: boolean | undefined;

    service.confirm(config).subscribe(confirmed => {
      result = confirmed;
    });

    expect(dialog.open).toHaveBeenCalledWith(ConfirmDialogComponent, {
      data: { title: 'Confirmar acción', message: '¿Eliminar registro?' },
      width: '400px',
      disableClose: true,
    });
    expect(result).toBeTrue();
  });

  it('confirm should open dialog with custom title', () => {
    const afterClosed$ = of(false);
    const mockRef = { afterClosed: () => afterClosed$ } as any;
    dialog.open.and.returnValue(mockRef);

    const config: ConfirmConfig = { title: 'Custom Title', message: 'Test message' };
    let result: boolean | undefined;

    service.confirm(config).subscribe(confirmed => {
      result = confirmed;
    });

    expect(dialog.open).toHaveBeenCalledWith(ConfirmDialogComponent, {
      data: { title: 'Custom Title', message: 'Test message' },
      width: '400px',
      disableClose: true,
    });
    expect(result).toBeFalse();
  });

  it('confirm should return false when dialog is cancelled', () => {
    const afterClosed$ = of(false);
    const mockRef = { afterClosed: () => afterClosed$ } as any;
    dialog.open.and.returnValue(mockRef);

    let result: boolean | undefined;
    service.confirm({ message: 'test' }).subscribe(confirmed => {
      result = confirmed;
    });

    expect(result).toBeFalse();
  });
});