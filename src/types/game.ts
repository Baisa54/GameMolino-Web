export type Bando = 'BLANCAS' | 'NEGRAS';

export type ModoJuego = 'BOT_FACIL' | 'BOT_INTERMEDIO' | 'PVP';

export type FaseJuego = 'SIN_COMENZAR' | 'PRIMERA_FASE' | 'SEGUNDA_FASE' | 'FINALIZADO';

export interface EstadoSalaDTO {
  codigo: string;
  modo: ModoJuego;
  esperandoOponente: boolean;
  fase: FaseJuego;
  modoEliminar: boolean;
  turno: string | null;
  jugadorBlancas: string | null;
  jugadorNegras: string | null;
  porColocarBlancas: number;
  porColocarNegras: number;
  eliminadasBlancas: number;
  eliminadasNegras: number;
  ganador: string | null;
  tablero: Record<string, Bando>;
  posicionesEnMolino: string[];
  historial: string[];
}

export interface SesionSalaResponse {
  codigo: string;
  token: string;
  miBando: Bando;
  estado: EstadoSalaDTO;
}
