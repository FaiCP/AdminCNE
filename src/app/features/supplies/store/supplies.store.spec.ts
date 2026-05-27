import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { SuppliesStore } from './supplies.store';
import { ToastrModule, ToastrService } from 'ngx-toastr';
import { ConfirmService } from 'src/app/core/confirm/confirm.service';
import { MatDialogModule } from '@angular/material/dialog';
import { of } from 'rxjs';
import { environment } from 'src/environments/environment';

describe('SuppliesStore', () => {
  let store: SuppliesStore;
  let httpMock: HttpTestingController;
  let toastr: ToastrService;
  let confirmService: jasmine.SpyObj<ConfirmService>;

  const mockResponse = {
    datos: {
      elementos: [
        { id: 1, idEquipo: 'EQ001', tipoSuministro: 'Toner', fechaRetiro: '', idEquipoAsignado: '' },
        { id: 2, idEquipo: 'EQ002', tipoSuministro: 'Cartucho', fechaRetiro: '', idEquipoAsignado: '' },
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
        SuppliesStore,
        { provide: ConfirmService, useValue: confirmSpy },
      ],
    });

    store = TestBed.inject(SuppliesStore);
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

  it('load should populate items and total', () => {
    store.load();

    const req = httpMock.expectOne(r => r.url === `${environment.apiUrl}/api/Suministros/LeerTodo`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);

    expect(store.items().length).toBe(2);
    expect(store.total()).toBe(2);
    expect(store.isLoading()).toBeFalse();
  });

  it('load should set isLoading to false on error', () => {
    spyOn(toastr, 'error');
    store.load();

    const req = httpMock.expectOne(r => r.url === `${environment.apiUrl}/api/Suministros/LeerTodo`);
    req.flush({ mensajes: ['Error'] }, { status: 500, statusText: 'Error' });

    expect(store.isLoading()).toBeFalse();
  });

  it('setPage should update pagination and reload', () => {
    spyOn(store, 'load');
    store.setPage(25, 2);
    expect(store.pageSize()).toBe(25);
    expect(store.pageIndex()).toBe(2);
    expect(store.load).toHaveBeenCalled();
  });

  it('setSearch should reset page index and reload', () => {
    spyOn(store, 'load');
    store.setSearch('toner');
    expect(store.pageIndex()).toBe(0);
  });

  it('startEdit and cancelEdit should manage editing state', () => {
    const item = { id: 5, tipoSuministro: 'Test' } as any;
    store.startEdit(item);
    expect(store.editingId()).toBe(5);
    expect(store.isEditing(5)).toBeTrue();

    store.cancelEdit();
    expect(store.editingId()).toBeNull();
    expect(store.editingSnap()).toEqual({});
  });

  it('updateSnap should merge partial changes', () => {
    store.startEdit({ id: 1, tipoSuministro: 'Old' } as any);
    store.updateSnap({ tipoSuministro: 'New' });
    expect(store.editingSnap().tipoSuministro).toBe('New');
  });

  it('saveEdit should update supply and reload', () => {
    spyOn(toastr, 'success');
    spyOn(store, 'load');

    store.startEdit({ id: 1, tipoSuministro: 'Toner' } as any);
    store.saveEdit();

    const req = httpMock.expectOne(`${environment.apiUrl}/api/Suministros/Actualizar/1`);
    req.flush({});

    expect(toastr.success).toHaveBeenCalledWith('Actualizado');
    expect(store.editingId()).toBeNull();
  });

  it('saveEdit should do nothing when no item is being edited', () => {
    store.saveEdit();
  });

  it('delete should confirm before deleting', () => {
    spyOn(toastr, 'success');
    store.delete(1);

    expect(confirmService.confirm).toHaveBeenCalledWith({
      message: '¿Eliminar el suministro con ID: 1?'
    });

    httpMock.expectOne(r => r.url.includes('Suministros/Eliminar')).flush({});
    expect(toastr.success).toHaveBeenCalledWith('Eliminado');

    const loadReq = httpMock.expectOne(r => r.url === `${environment.apiUrl}/api/Suministros/LeerTodo`);
    loadReq.flush(mockResponse);
  });
});