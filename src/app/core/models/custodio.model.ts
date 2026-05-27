export interface Custodio {
  id: number;
  nombreEmpleado: string;
  cedulaEmpleado: string;
  cargoEmpleado: string;
  departamento: string;
  id_departamento: number;
  [key: string]: unknown;
}