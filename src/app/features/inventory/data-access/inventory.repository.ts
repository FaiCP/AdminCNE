import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService, PaginatedResponse, ListParams } from 'src/app/core/http/api.service';
import { Hardware, Kit } from 'src/app/core/models';

@Injectable({ providedIn: 'root' })
export class InventoryRepository extends ApiService {

  getHardwareList(params: ListParams): Observable<PaginatedResponse<Hardware>> {
    return this.getList('Hardware/LeerTodo', params);
  }

  updateHardware(id: number, body: Partial<Hardware>): Observable<Hardware> {
    return this.update('Hardware/Actualizar', id, body);
  }

  deleteHardware(ids: number[]): Observable<void> {
    return this.deleteMany('Hardware/Eliminar', ids);
  }

  getActaPdf(): Observable<Blob> {
    return this.getBlob('Hardware/GenerarActa');
  }

  getActaExcel(): Observable<Blob> {
    return this.getBlob('Hardware/GenerarActaExcel');
  }

  createHardware(body: Partial<Hardware>): Observable<any> {
    return this.create('Hardware/Crear', body);
  }

  getKitsList(params: ListParams): Observable<PaginatedResponse<Kit>> {
    return this.getList('Kits/LeerTodo', params);
  }

  createKit(body: Partial<Kit>): Observable<any> {
    return this.create('Kits/Crear', body);
  }

  updateKit(id: number, body: Partial<Kit>): Observable<Kit> {
    return this.update('Kits/Actualizar', id, body);
  }

  getKitsActaPdf(): Observable<Blob> {
    return this.getBlob('Kits/GenerarActa');
  }

  triggerDownload(blob: Blob, name: string, ext: string): void {
    this.downloadFile(blob, name, ext);
  }
}
