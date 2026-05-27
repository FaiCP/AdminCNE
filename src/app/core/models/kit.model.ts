export interface Kit {
  id: number;
  insumo: string;
  modelo: string;
  marca: string;
  serie: string;
  estado: string;
  cantidad: number;
  observacion: string;
  [key: string]: unknown;
}