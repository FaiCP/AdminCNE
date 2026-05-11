import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService, PaginatedResponse, ListParams } from 'src/app/core/http/api.service';
import { Personal } from 'src/app/core/models';

@Injectable({ providedIn: 'root' })
export class StaffRepository extends ApiService {

  getStaffList(params: ListParams): Observable<PaginatedResponse<Personal>> {
    return this.getList('Personal/LeerTodo', params);
  }

  createStaff(body: Partial<Personal>): Observable<any> {
    return this.create('Personal/Crear', body);
  }

  updateStaff(id: number, body: Partial<Personal>): Observable<Personal> {
    return this.update('Personal/Actualizar', id, body);
  }

  deleteStaff(ids: number[]): Observable<void> {
    return this.deleteMany('Personal/Eliminar', ids);
  }

  assignAdmin(id: number): Observable<any> {
    return this.update('personal/AsignarAdmin', id, {});
  }

  getActaPdf(ids: number[]): Observable<Blob> {
    return this.getBlob('Personal/GenerarActa', { ids: ids.join(',') });
  }

  triggerDownload(blob: Blob, name: string, ext: string): void {
    this.downloadFile(blob, name, ext);
  }
}