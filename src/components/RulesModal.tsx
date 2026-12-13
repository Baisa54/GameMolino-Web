import React from 'react';
import { X } from 'lucide-react';

interface RulesModalProps {
  abierto: boolean;
  onCerrar: () => void;
}

export const RulesModal: React.FC<RulesModalProps> = ({ abierto, onCerrar }) => {
  if (!abierto) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-2xl border border-[#283548] bg-[#131C31] p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#283548] pb-3 mb-4">
          <h3 className="text-lg font-bold text-white">Reglas de El Molino</h3>
          <button
            type="button"
            onClick={onCerrar}
            className="rounded-lg p-1.5 text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <ul className="space-y-3 text-sm text-slate-300 leading-relaxed">
          <li>
            <strong className="text-sky-400">1. Colocación (9 fichas):</strong> alterná turnos ubicando tus fichas en cualquier casilla libre del tablero de 24 intersecciones.
          </li>
          <li>
            <strong className="text-amber-400">2. Molinos y protección:</strong> al alinear 3 fichas consecutivas (horizontal, vertical o diagonal) formás un molino y eliminás una ficha rival. No podés eliminar piezas que formen parte de un molino salvo que todas las fichas rivales estén en molinos.
          </li>
          <li>
            <strong className="text-violet-400">3. Movimiento:</strong> tras colocar las 9 fichas, desplazá tus piezas hacia casillas adyacentes libres (marcadas en verde al seleccionar una ficha).
          </li>
          <li>
            <strong className="text-emerald-400">4. Victoria:</strong> ganás eliminando 7 fichas rivales, bloqueando todos los movimientos legales del oponente o por rendición.
          </li>
        </ul>
      </div>
    </div>
  );
};
