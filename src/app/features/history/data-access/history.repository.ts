import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService, PaginatedResponse, ListParams } from 'src/app/core/http/api.service';
import { HistorialEntry, Custodio } from 'src/app/core/models';

@Injectable({ providedIn: 'root' })
export class HistoryRepository extends ApiService {

  getHistorialList(
    cantidad: number,
    pagina: number,
    busqueda: string,
    idCustodio: number
  ): Observable<PaginatedResponse<HistorialEntry>> {
    return this.getListCustom<PaginatedResponse<HistorialEntry>>(
      'HistorialPrestamos/LeerTodo',
      { cantidad, pagina, busqueda, idCustodio }
    );
  }

  getCustodios(): Observable<PaginatedResponse<Custodio>> {
    return this.getList<Custodio>('Custodios/LeerTodo', { cantidad: 100, pagina: 0, busqueda: '' });
  }

  getActaPdf(ids: number[]): Observable<Blob> {
    return this.getBlob('HistorialPrestamos/GenerarActa', { ids: ids.join(',') });
  }

  triggerDownload(blob: Blob, name: string, ext: string): void {
    this.downloadFile(blob, name, ext);
  }
}