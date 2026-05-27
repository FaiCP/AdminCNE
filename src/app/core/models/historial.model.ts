export interface HistorialEntry {
  id: number;
  idEquipo: string;
  nombreDispositivo: string;
  codigoCne: string;
  modelo: string;
  marca: string;
  fechaAsignacion: string;
  fechaDevolucion: string;
  valor: number;
  estado: string;
  hardware?: {
    modelo?: string;
    marca?: string;
    valor?: number;
    estado?: string;
  };
  [key: string]: unknown;
}