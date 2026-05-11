import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { LoansStore } from './loans.store';
import { ToastrModule, ToastrService } from 'ngx-toastr';
import { ConfirmService } from 'src/app/core/confirm/confirm.service';
import { MatDialogModule } from '@angular/material/dialog';
import { of } from 'rxjs';
import { environment } from 'src/environments/environment';

describe('LoansStore', () => {
  let store: LoansStore;
  let httpMock: HttpTestingController;
  let confirmService: jasmine.SpyObj<ConfirmService>;

  const mockResponse = {
    datos: {
      elementos: [
        { id: 1, nombreCustodio: 'Ana', nombreDispositivo: 'Laptop', idEquipo: 'EQ1' },
        { id: 2, nombreCustodio: 'Bob', nombreDispositivo: 'Monitor', idEquipo: 'EQ2' },
      ],
      cantidadTotal: 2,
    }
  };

  beforeEach(() => {
    const confirmSpy = jasmine.createSpyObj<ConfirmService>('ConfirmService', ['confirm']);
    confirmSpy.confirm.and.returnValue(of(true));

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, ToastrModule.forRoot(), MatDialogModule],
      providers: [
        LoansStore,
        { provide: ConfirmService, useValue: confirmSpy },
      ],
    });

    store = TestBed.inject(LoansStore);
    httpMock = TestBed.inject(HttpTestingController);
    confirmService = TestBed.inject(ConfirmService) as jasmine.SpyObj<ConfirmService>;
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(store).toBeTruthy();
  });

  it('load should populate items and total', () => {
    store.load();

    const req = httpMock.expectOne(r => r.url === `${environment.apiUrl}/api/GestionActivos/LeerTodo`);
    req.flush(mockResponse);

    expect(store.items().length).toBe(2);
    expect(store.total()).toBe(2);
    expect(store.isLoading()).toBeFalse();
  });

  it('startEdit should add to editingIds and editingMap', () => {
    const item = { id: 3, nombreCustodio: 'Test' } as any;
    store.startEdit(item);

    expect(store.isEditing(3)).toBeTrue();
    expect(store.editingIds()).toContain(3);
  });

  it('cancelEdit should remove from editingIds and editingMap', () => {
    const item = { id: 3, nombreCustodio: 'Test' } as any;
    store.startEdit(item);
    store.cancelEdit(item);

    expect(store.isEditing(3)).toBeFalse();
    expect(store.editingIds()).not.toContain(3);
  });

  it('updateSnap should merge changes for specific id', () => {
    const item = { id: 3, nombreCustodio: 'Old' } as any;
    store.startEdit(item);
    store.updateSnap(3, { nombreCustodio: 'New' });

    expect(store.editingMap()[3].nombreCustodio).toBe('New');
  });

  it('isEditing should return false for non-edited id', () => {
    expect(store.isEditing(99)).toBeFalse();
  });

  it('delete should confirm before deleting', () => {
    spyOn(TestBed.inject(LoansStore), 'load');
    store.delete(1);

    expect(confirmService.confirm).toHaveBeenCalledWith({
      message: '¿Eliminar el préstamo con ID: 1?'
    });

    httpMock.expectOne(r => r.url.includes('GestionActivos/Eliminar')).flush({});
  });
});