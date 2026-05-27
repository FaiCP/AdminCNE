import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from 'src/app/core/http/api.service';

@Injectable({ providedIn: 'root' })
export class ReportesRepository extends ApiService {

  getInventarioTotal(): Observable<any> {
    return this.http.get(`${this.baseUrl}/Reportes/InventarioTotal`);
  }

  getPrestamosPorMes(): Observable<any> {
    return this.http.get(`${this.baseUrl}/Reportes/PrestamosPorMes`);
  }
}