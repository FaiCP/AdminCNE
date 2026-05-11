export interface Suministro {
  id: number;
  idEquipo: string;
  tipoSuministro: string;
  fechaRetiro: string;
  idEquipoAsignado: string;
  [key: string]: unknown;
}