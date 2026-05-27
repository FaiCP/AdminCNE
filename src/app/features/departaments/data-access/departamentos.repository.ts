import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService, PaginatedResponse, ListParams } from 'src/app/core/http/api.service';
import { Departamento } from 'src/app/core/models';

@Injectable({ providedIn: 'root' })
export class DepartamentosRepository extends ApiService {

  getDepartamentosList(params: ListParams): Observable<PaginatedResponse<Departamento>> {
    return this.getList('departamentos/LeerTodo', params);
  }
}