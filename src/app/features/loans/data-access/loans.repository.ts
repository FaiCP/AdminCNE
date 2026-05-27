import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService, PaginatedResponse, ListParams } from 'src/app/core/http/api.service';
import { Prestamo } from 'src/app/core/models';

@Injectable({ providedIn: 'root' })
export class LoansRepository extends ApiService {

  getLoansList(params: ListParams): Observable<PaginatedResponse<Prestamo>> {
    return this.getList('GestionActivos/LeerTodo', params);
  }

  createLoan(body: unknown): Observable<any> {
    return this.create('GestionActivos/Crear', body);
  }

  updateLoan(id: number, body: Partial<Prestamo>): Observable<Prestamo> {
    return this.update('GestionActivos/Actualizar', id, body);
  }

  deleteLoan(ids: number[]): Observable<void> {
    return this.deleteMany('GestionActivos/Eliminar', ids);
  }

  getDevolucionPdf(ids: number[]): Observable<Blob> {
    return this.getBlob('GestionActivos/devolucion', { ids: ids.join(',') });
  }

  getActaPdf(ids: number[]): Observable<Blob> {
    return this.getBlob('GestionActivos/acta', { ids: ids.join(',') });
  }

  getReportePdf(): Observable<Blob> {
    return this.getBlob('Personal/GenerarReporte');
  }

  getReporteExcel(): Observable<Blob> {
    return this.getBlob('Personal/GenerarReporteExel');
  }

  triggerDownload(blob: Blob, name: string, ext: string): void {
    this.downloadFile(blob, name, ext);
  }
}