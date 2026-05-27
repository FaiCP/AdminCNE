import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService, PaginatedResponse, ListParams } from 'src/app/core/http/api.service';
import { Custodio } from 'src/app/core/models';

@Injectable({ providedIn: 'root' })
export class CustodiansRepository extends ApiService {

  getCustodiansList(params: ListParams): Observable<PaginatedResponse<Custodio>> {
    return this.getList('Custodios/LeerTodo', params);
  }

  createCustodian(body: Partial<Custodio>): Observable<any> {
    return this.create('Custodios/Crear', body);
  }

  updateCustodian(id: number, body: Partial<Custodio>): Observable<Custodio> {
    return this.update('Custodios/Actualizar', id, body);
  }

  deleteCustodian(ids: number[]): Observable<void> {
    return this.deleteMany('Custodios/Eliminar', ids);
  }
}