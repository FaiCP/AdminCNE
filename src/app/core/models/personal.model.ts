export interface Personal {
  id: number;
  cedula: string;
  nombre: string;
  cargo: string;
  email?: string;
  tempPass?: string;
  [key: string]: unknown;
}