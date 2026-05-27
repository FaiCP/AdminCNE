import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { StaffStore } from './staff.store';
import { ToastrModule, ToastrService } from 'ngx-toastr';
import { ConfirmService } from 'src/app/core/confirm/confirm.service';
import { MatDialogModule } from '@angular/material/dialog';
import { of } from 'rxjs';
import { environment } from 'src/environments/environment';

describe('StaffStore', () => {
  let store: StaffStore;
  let httpMock: HttpTestingController;
  let toastr: ToastrService;
  let confirmService: jasmine.SpyObj<ConfirmService>;

  const mockResponse = {
    datos: {
      elementos: [
        { id: 1, cedula: '12345678', nombre: 'Ana', cargo: 'Admin', email: 'ana@test.com' },
        { id: 2, cedula: '87654321', nombre: 'Bob', cargo: 'User', email: 'bob@test.com' },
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
        StaffStore,
        { provide: ConfirmService, useValue: confirmSpy },
      ],
    });

    store = TestBed.inject(StaffStore);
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

    const req = httpMock.expectOne(r => r.url === `${environment.apiUrl}/api/Personal/LeerTodo`);
    req.flush(mockResponse);

    expect(store.items().length).toBe(2);
    expect(store.total()).toBe(2);
    expect(store.isLoading()).toBeFalse();
  });

  it('load should set isLoading to false on error', () => {
    spyOn(toastr, 'error');
    store.load();

    const req = httpMock.expectOne(r => r.url === `${environment.apiUrl}/api/Personal/LeerTodo`);
    req.flush({ mensajes: ['Error'] }, { status: 500, statusText: 'Error' });

    expect(store.isLoading()).toBeFalse();
  });

  it('startEdit and cancelEdit should manage editing state', () => {
    const item = { id: 5, nombre: 'Test' } as any;
    store.startEdit(item);
    expect(store.editingId()).toBe(5);
    expect(store.isEditing(5)).toBeTrue();

    store.cancelEdit();
    expect(store.editingId()).toBeNull();
  });

  it('saveEdit should update and reload', () => {
    spyOn(toastr, 'success');
    spyOn(store, 'load');

    store.startEdit({ id: 1, nombre: 'Ana' } as any);
    store.saveEdit();

    const req = httpMock.expectOne(`${environment.apiUrl}/api/Personal/Actualizar/1`);
    req.flush({});

    expect(toastr.success).toHaveBeenCalledWith('Actualizado');
    expect(store.editingId()).toBeNull();
  });

  it('delete should confirm before deleting', () => {
    spyOn(toastr, 'success');
    store.delete(1);

    expect(confirmService.confirm).toHaveBeenCalledWith({
      message: '¿Eliminar el personal con ID: 1?'
    });

    httpMock.expectOne(r => r.url.includes('Personal/Eliminar')).flush({});
    expect(toastr.success).toHaveBeenCalledWith('Eliminado');

    const loadReq = httpMock.expectOne(r => r.url === `${environment.apiUrl}/api/Personal/LeerTodo`);
    loadReq.flush(mockResponse);
  });

  it('toggleSelected should add and remove IDs', () => {
    store.toggleSelected(1, true);
    store.toggleSelected(2, true);
    expect(store.selected()).toContain(1);
    expect(store.selected()).toContain(2);

    store.toggleSelected(1, false);
    expect(store.selected()).not.toContain(1);
    expect(store.selected()).toContain(2);
  });

  it('downloadActaPdf should warn when no rows selected', () => {
    spyOn(toastr, 'warning');
    store.downloadActaPdf();
    expect(toastr.warning).toHaveBeenCalledWith('Seleccione al menos un registro');
  });
});