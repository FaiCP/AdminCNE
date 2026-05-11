import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { InventoryStore } from './inventory.store';
import { ToastrModule, ToastrService } from 'ngx-toastr';
import { ConfirmService } from 'src/app/core/confirm/confirm.service';
import { MatDialogModule } from '@angular/material/dialog';
import { of } from 'rxjs';
import { environment } from 'src/environments/environment';

describe('InventoryStore', () => {
  let store: InventoryStore;
  let httpMock: HttpTestingController;
  let toastr: ToastrService;
  let confirmService: jasmine.SpyObj<ConfirmService>;

  const mockHardwareResponse = {
    datos: {
      elementos: [
        { id: 1, codigoCne: 'CNE001', idEquipo: 'EQ001', nombreCustodio: 'John', nombreDispositivo: 'Laptop', marca: 'Dell', modelo: 'XPS', estado: 'Activo', valor: 1500, descripcion: 'Laptop' },
        { id: 2, codigoCne: 'CNE002', idEquipo: 'EQ002', nombreCustodio: 'Jane', nombreDispositivo: 'Monitor', marca: 'LG', modelo: '27UK', estado: 'Activo', valor: 300, descripcion: 'Monitor' },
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
        InventoryStore,
        { provide: ConfirmService, useValue: confirmSpy },
      ],
    });

    store = TestBed.inject(InventoryStore);
    httpMock = TestBed.inject(HttpTestingController);
    toastr = TestBed.inject(ToastrService);
    confirmService = TestBed.inject(ConfirmService) as jasmine.SpyObj<ConfirmService>;
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(store).toBeTruthy();
  });

  it('loadHardware should populate items and total', () => {
    store.loadHardware();

    const req = httpMock.expectOne(r => r.url === `${environment.apiUrl}/api/Hardware/LeerTodo`);
    expect(req.request.method).toBe('GET');
    req.flush(mockHardwareResponse);

    expect(store.items().length).toBe(2);
    expect(store.total()).toBe(2);
    expect(store.isLoading()).toBeFalse();
  });

  it('loadHardware should set isLoading to false on error', () => {
    spyOn(toastr, 'error');
    store.loadHardware();

    const req = httpMock.expectOne(r => r.url === `${environment.apiUrl}/api/Hardware/LeerTodo`);
    req.flush({ mensajes: ['Error del servidor'] }, { status: 500, statusText: 'Server Error' });

    expect(store.isLoading()).toBeFalse();
  });

  it('setPage should update pagination and reload', () => {
    spyOn(store, 'loadHardware');
    store.setPage(25, 2);
    expect(store.pageSize()).toBe(25);
    expect(store.pageIndex()).toBe(2);
    expect(store.loadHardware).toHaveBeenCalled();
  });

  it('setSearch should reset page and reload', () => {
    spyOn(store, 'loadHardware');
    store.setSearch('laptop');
    expect(store.pageIndex()).toBe(0);
    expect(store.loadHardware).toHaveBeenCalled();
  });

  it('startEdit should set editingId and editingSnap', () => {
    const item = { id: 5, nombreDispositivo: 'Test' } as any;
    store.startEdit(item);
    expect(store.editingId()).toBe(5);
    expect(store.editingSnap()).toEqual({ id: 5, nombreDispositivo: 'Test' });
  });

  it('cancelEdit should clear editingId and editingSnap', () => {
    store.startEdit({ id: 1 } as any);
    store.cancelEdit();
    expect(store.editingId()).toBeNull();
    expect(store.editingSnap()).toEqual({});
  });

  it('isEditing should return true for matching id', () => {
    store.startEdit({ id: 3 } as any);
    expect(store.isEditing(3)).toBeTrue();
    expect(store.isEditing(99)).toBeFalse();
  });

  it('updateSnap should merge changes into editingSnap', () => {
    store.startEdit({ id: 1, nombreDispositivo: 'Old' } as any);
    store.updateSnap({ nombreDispositivo: 'New' });
    expect(store.editingSnap().nombreDispositivo).toBe('New');
  });

  it('saveHardwareEdit should call repo and reload on success', () => {
    spyOn(toastr, 'success');
    spyOn(store, 'loadHardware');

    store.startEdit({ id: 1, nombreDispositivo: 'Laptop' } as any);
    store.saveHardwareEdit();

    const req = httpMock.expectOne(`${environment.apiUrl}/api/Hardware/Actualizar/1`);
    expect(req.request.method).toBe('PUT');
    req.flush({});

    expect(toastr.success).toHaveBeenCalledWith('Actualizado');
    expect(store.editingId()).toBeNull();
    expect(store.loadHardware).toHaveBeenCalled();
  });

  it('saveHardwareEdit should do nothing when no item is being edited', () => {
    store.saveHardwareEdit();
  });

  it('deleteHardware should confirm, delete, and reload', () => {
    spyOn(toastr, 'success');
    spyOn(store, 'loadHardware');

    store.deleteHardware(1);

    expect(confirmService.confirm).toHaveBeenCalledWith({
      message: '¿Eliminar el equipo con ID: 1?'
    });

    httpMock.expectOne(r => r.url.includes('Hardware/Eliminar')).flush({});
    expect(toastr.success).toHaveBeenCalledWith('Eliminado');
    expect(store.loadHardware).toHaveBeenCalled();
  });

  it('loadKits should populate kits and totalKits', () => {
    const mockKitResponse = {
      datos: {
        elementos: [{ id: 1, insumo: 'Kit A', modelo: 'M1', marca: 'B', serie: 'S1', estado: 'Activo', cantidad: 5, observacion: '' }],
        cantidadTotal: 1,
      }
    };

    store.loadKits();

    const req = httpMock.expectOne(r => r.url === `${environment.apiUrl}/api/Kits/LeerTodo`);
    req.flush(mockKitResponse);

    expect(store.kits().length).toBe(1);
    expect(store.totalKits()).toBe(1);
  });
});