import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService, PaginatedResponse, ListParams } from 'src/app/core/http/api.service';
import { Suministro } from 'src/app/core/models';

@Injectable({ providedIn: 'root' })
export class SuppliesRepository extends ApiService {

  getSuppliesList(params: ListParams): Observable<PaginatedResponse<Suministro>> {
    return this.getList('Suministros/LeerTodo', params);
  }

  createSupply(body: Partial<Suministro>): Observable<any> {
    return this.create('Suministros/Crear', body);
  }

  updateSupply(id: number, body: Partial<Suministro>): Observable<Suministro> {
    return this.update('Suministros/Actualizar', id, body);
  }

  deleteSupply(ids: number[]): Observable<void> {
    return this.deleteMany('Suministros/Eliminar', ids);
  }
}