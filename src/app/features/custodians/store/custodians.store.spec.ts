import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { CustodiansStore } from './custodians.store';
import { ToastrModule, ToastrService } from 'ngx-toastr';
import { ConfirmService } from 'src/app/core/confirm/confirm.service';
import { MatDialogModule } from '@angular/material/dialog';
import { of } from 'rxjs';
import { environment } from 'src/environments/environment';

describe('CustodiansStore', () => {
  let store: CustodiansStore;
  let httpMock: HttpTestingController;
  let toastr: ToastrService;
  let confirmService: jasmine.SpyObj<ConfirmService>;

  const mockResponse = {
    datos: {
      elementos: [
        { id: 1, nombreEmpleado: 'Ana', cedulaEmpleado: '123', cargoEmpleado: 'Dir', departamento: 'TI', id_departamento: 1 },
        { id: 2, nombreEmpleado: 'Bob', cedulaEmpleado: '456', cargoEmpleado: 'Dev', departamento: 'Ops', id_departamento: 2 },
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
        CustodiansStore,
        { provide: ConfirmService, useValue: confirmSpy },
      ],
    });

    store = TestBed.inject(CustodiansStore);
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

    const req = httpMock.expectOne(r => r.url === `${environment.apiUrl}/api/Custodios/LeerTodo`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);

    expect(store.items().length).toBe(2);
    expect(store.total()).toBe(2);
    expect(store.isLoading()).toBeFalse();
  });

  it('load should set isLoading to false on error', () => {
    spyOn(toastr, 'error');
    store.load();

    const req = httpMock.expectOne(r => r.url === `${environment.apiUrl}/api/Custodios/LeerTodo`);
    req.flush({ mensajes: ['Error'] }, { status: 500, statusText: 'Error' });

    expect(store.isLoading()).toBeFalse();
  });

  it('startEdit and cancelEdit should manage editing state', () => {
    const item = { id: 5, nombreEmpleado: 'Test' } as any;
    store.startEdit(item);
    expect(store.editingId()).toBe(5);
    expect(store.isEditing(5)).toBeTrue();

    store.cancelEdit();
    expect(store.editingId()).toBeNull();
  });

  it('saveEdit should update and reload', () => {
    spyOn(toastr, 'success');
    spyOn(store, 'load');

    store.startEdit({ id: 1, nombreEmpleado: 'Ana' } as any);
    store.saveEdit();

    const req = httpMock.expectOne(`${environment.apiUrl}/api/Custodios/Actualizar/1`);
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
      message: '¿Eliminar el custodio con ID: 1?'
    });

    const delReq = httpMock.expectOne(r => r.url.includes('Custodios/Eliminar'));
    delReq.flush({});
    expect(toastr.success).toHaveBeenCalledWith('Eliminado');

    const loadReq = httpMock.expectOne(r => r.url === `${environment.apiUrl}/api/Custodios/LeerTodo`);
    loadReq.flush(mockResponse);
  });

  it('setPage should update pagination and reload', () => {
    spyOn(store, 'load');
    store.setPage(20, 3);
    expect(store.pageSize()).toBe(20);
    expect(store.pageIndex()).toBe(3);
  });

  it('setSearch should reset page index', () => {
    spyOn(store, 'load');
    store.setSearch('test');
    expect(store.pageIndex()).toBe(0);
  });
});