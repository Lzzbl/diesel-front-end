import type { Unidad } from './Unidad.entity';

export interface Ticket {
  id: number;
  ticket: number;
  fechaDespacho: string;
  volumen: number;
  venta: number;
  precioLitro: number;
  claveUnidad: string;
  bomba: number;
  inventario: string | null;
  idLiquidacion: string | null;
  base: number;
  idOperador: string | null;
  comentario: string | null;
  sello: string | null;
  urea: number | null;
  proveedor: number;
  fechaPrimerLiquidacion: string | null;
  estatusBomba: number;
  documento: string | null;
  fechaInicioCargaUTC: string;
  idUnidadTag: number;
  idTerminal: number;
  unidadSugerida: string;
  serverDateUTC: string;
}

export interface TicketSelection {
  ticket: Ticket;
  unidadSeleccionada: Unidad | null;
}