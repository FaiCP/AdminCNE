export interface Hardware {
  id: number;
  codigoCne: string;
  idEquipo: string;
  nombreCustodio: string;
  nombreDispositivo: string;
  marca: string;
  modelo: string;
  estado: string;
  valor: number;
  descripcion: string;
  ram?: string;
  rom?: string;
  procesador?: string;
  ubicacion?: string;
  [key: string]: unknown;
}