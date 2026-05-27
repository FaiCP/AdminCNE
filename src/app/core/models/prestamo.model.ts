export interface Prestamo {
  id: number;
  nombreCustodio: string;
  nombreDispositivo: string;
  marca: string;
  idEquipo: string;
  modelo: string;
  codigoCne: string;
  fechaAsignacion: string;
  fechaDevolucion: string;
  [key: string]: unknown;
}