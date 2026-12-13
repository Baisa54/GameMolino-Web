import React from 'react';
import { Bando, EstadoSalaDTO } from '../types/game';

interface HudBarProps {
  estado: EstadoSalaDTO;
  miBando: Bando;
}

export const HudBar: React.FC<HudBarProps> = ({ estado, miBando }) => {
  const esTurnoBlancas = Boolean(estado.turno && estado.turno === estado.jugadorBlancas);
  const esTurnoNegras = Boolean(estado.turno && estado.turno === estado.jugadorNegras);

  let etiquetaFase = 'EN ESPERA';
  let claseFase = 'text-slate-400';
  if (estado.fase === 'FINALIZADO') {
    etiquetaFase = 'PARTIDA FINALIZADA';
    claseFase = 'text-amber-400';
  } else if (estado.modoEliminar) {
    etiquetaFase = '⚡ MOLINO ACTIVO · CAPTURA';
    claseFase = 'text-amber-400';
  } else if (estado.fase === 'PRIMERA_FASE') {
    etiquetaFase = 'FASE 1 · COLOCACIÓN';
    claseFase = 'text-sky-400';
  } else if (estado.fase === 'SEGUNDA_FASE') {
    etiquetaFase = 'FASE 2 · MOVIMIENTO';
    claseFase = 'text-violet-400';
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
      {/* Blancas */}
      <div
        className={`flex items-center gap-3 rounded-xl border px-4 py-3 bg-[#131C31] transition ${
          esTurnoBlancas && estado.fase !== 'FINALIZADO' ? 'border-emerald-500/80 shadow-lg shadow-emerald-500/10' : 'border-[#283548]'
        }`}
      >
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-white to-slate-300 border-2 border-slate-100 shrink-0" />
        <div className="min-w-0">
          <div className="text-[11px] font-bold tracking-wider text-slate-400">FICHAS BLANCAS</div>
          <div className="font-bold text-slate-100 truncate">
            {estado.jugadorBlancas || 'Esperando...'} {miBando === 'BLANCAS' ? '(Vos)' : ''}
          </div>
          <div className="text-xs text-slate-400">
            Por colocar: <strong className="text-slate-200">{estado.porColocarBlancas}</strong> · Capturadas:{' '}
            <strong className="text-slate-200">{estado.eliminadasBlancas}</strong>
          </div>
        </div>
      </div>

      {/* Estado Central */}
      <div
        className={`flex flex-col items-center justify-center rounded-xl border px-4 py-3 bg-[#131C31] text-center ${
          estado.modoEliminar
            ? 'border-amber-500/80'
            : estado.fase === 'FINALIZADO'
            ? 'border-amber-400'
            : 'border-[#283548]'
        }`}
      >
        <span className={`text-xs font-extrabold tracking-wider ${claseFase}`}>{etiquetaFase}</span>
        <span className="text-base font-bold text-slate-100 mt-0.5">
          {estado.fase === 'FINALIZADO'
            ? `Ganador: ${estado.ganador}`
            : estado.esperandoOponente
            ? 'Esperando al oponente PvP...'
            : `Turno de ${estado.turno}`}
        </span>
      </div>

      {/* Negras */}
      <div
        className={`flex items-center gap-3 rounded-xl border px-4 py-3 bg-[#131C31] transition ${
          esTurnoNegras && estado.fase !== 'FINALIZADO' ? 'border-emerald-500/80 shadow-lg shadow-emerald-500/10' : 'border-[#283548]'
        }`}
      >
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-slate-600 to-slate-950 border-2 border-slate-400 shrink-0" />
        <div className="min-w-0">
          <div className="text-[11px] font-bold tracking-wider text-slate-400">FICHAS NEGRAS</div>
          <div className="font-bold text-slate-100 truncate">
            {estado.jugadorNegras || 'Esperando rival...'} {miBando === 'NEGRAS' ? '(Vos)' : ''}
          </div>
          <div className="text-xs text-slate-400">
            Por colocar: <strong className="text-slate-200">{estado.porColocarNegras}</strong> · Capturadas:{' '}
            <strong className="text-slate-200">{estado.eliminadasNegras}</strong>
          </div>
        </div>
      </div>
    </div>
  );
};
