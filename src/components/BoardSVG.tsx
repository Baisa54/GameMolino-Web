import React from 'react';
import { Bando } from '../types/game';

interface BoardSVGProps {
  tablero: Record<string, Bando>;
  posicionesEnMolino: string[];
  seleccionada: string | null;
  destinosValidos: string[];
  interactivo: boolean;
  onClickCasilla: (posicion: string) => void;
}

const COORDENADAS: Record<string, [number, number]> = {
  A1: [0, 0], D1: [3, 0], G1: [6, 0],
  B2: [1, 1], D2: [3, 1], F2: [5, 1],
  C3: [2, 2], D3: [3, 2], E3: [4, 2],
  A4: [0, 3], B4: [1, 3], C4: [2, 3], E4: [4, 3], F4: [5, 3], G4: [6, 3],
  C5: [2, 4], D5: [3, 4], E5: [4, 4],
  B6: [1, 5], D6: [3, 5], F6: [5, 5],
  A7: [0, 6], D7: [3, 6], G7: [6, 6],
};

const LINEAS_ORTOGONALES: [string, string][] = [
  ['A1', 'G1'], ['G1', 'G7'], ['G7', 'A7'], ['A7', 'A1'],
  ['B2', 'F2'], ['F2', 'F6'], ['F6', 'B6'], ['B6', 'B2'],
  ['C3', 'E3'], ['E3', 'E5'], ['E5', 'C5'], ['C5', 'C3'],
  ['D1', 'D3'], ['D5', 'D7'], ['A4', 'C4'], ['E4', 'G4'],
];

const LINEAS_DIAGONALES: [string, string][] = [
  ['A1', 'C3'],
  ['G1', 'E3'],
  ['A7', 'C5'],
  ['G7', 'E5'],
];

const SIZE = 600;
const PADDING = 62;
const STEP = (SIZE - PADDING * 2) / 6;

function punto(pos: string): { x: number; y: number } {
  const [col, row] = COORDENADAS[pos];
  return {
    x: PADDING + col * STEP,
    y: PADDING + row * STEP,
  };
}

export const BoardSVG: React.FC<BoardSVGProps> = ({
  tablero,
  posicionesEnMolino,
  seleccionada,
  destinosValidos,
  interactivo,
  onClickCasilla,
}) => {
  const molinosSet = new Set(posicionesEnMolino);
  const destinosSet = new Set(destinosValidos);

  return (
    <div className="w-full max-w-[560px] mx-auto aspect-square select-none">
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="w-full h-full drop-shadow-2xl"
        role="img"
        aria-label="Tablero de El Molino"
      >
        <defs>
          <radialGradient id="grad-blancas" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="65%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </radialGradient>
          <radialGradient id="grad-negras" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="65%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#090D16" />
          </radialGradient>
        </defs>

        {/* Tarjeta del tablero */}
        <rect
          x="10"
          y="10"
          width={SIZE - 20}
          height={SIZE - 20}
          rx="26"
          fill="#131C31"
          stroke="#283548"
          strokeWidth="2"
        />

        {/* 4 diagonales de El Molino */}
        {LINEAS_DIAGONALES.map(([a, b]) => {
          const p1 = punto(a);
          const p2 = punto(b);
          return (
            <line
              key={`${a}-${b}`}
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              stroke="#3B4D6B"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          );
        })}

        {/* 3 cuadrados concéntricos y puentes */}
        {LINEAS_ORTOGONALES.map(([a, b]) => {
          const p1 = punto(a);
          const p2 = punto(b);
          return (
            <line
              key={`${a}-${b}`}
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              stroke="#475569"
              strokeWidth="3.6"
              strokeLinecap="round"
            />
          );
        })}

        {/* 24 intersecciones y fichas */}
        {Object.keys(COORDENADAS).map((pos) => {
          const { x, y } = punto(pos);
          const ficha = tablero[pos];
          const esSeleccionada = seleccionada === pos;
          const esDestino = destinosSet.has(pos);
          const enMolino = Boolean(ficha && molinosSet.has(pos));

          return (
            <g
              key={pos}
              onClick={() => interactivo && onClickCasilla(pos)}
              className={interactivo ? 'cursor-pointer group' : 'cursor-default'}
            >
              {/* Halo de molino */}
              {enMolino && (
                <circle
                  cx={x}
                  cy={y}
                  r={25}
                  fill="rgba(245, 158, 11, 0.22)"
                  stroke="#F59E0B"
                  strokeWidth="2.6"
                />
              )}

              {/* Halo de selección */}
              {esSeleccionada && (
                <circle
                  cx={x}
                  cy={y}
                  r={25}
                  fill="rgba(56, 189, 248, 0.26)"
                  stroke="#38BDF8"
                  strokeWidth="3"
                />
              )}

              {/* Halo de destino válido */}
              {esDestino && (
                <circle
                  cx={x}
                  cy={y}
                  r={21}
                  fill="rgba(16, 185, 129, 0.25)"
                  stroke="#10B981"
                  strokeWidth="2.5"
                />
              )}

              {/* Ficha o intersección vacía */}
              {ficha ? (
                <>
                  <circle cx={x + 2} cy={y + 3} r={18.5} fill="rgba(0,0,0,0.45)" />
                  <circle
                    cx={x}
                    cy={y}
                    r={18.5}
                    fill={ficha === 'BLANCAS' ? 'url(#grad-blancas)' : 'url(#grad-negras)'}
                    stroke={ficha === 'BLANCAS' ? '#F8FAFC' : '#94A3B8'}
                    strokeWidth="2"
                  />
                </>
              ) : (
                <circle
                  cx={x}
                  cy={y}
                  r={9}
                  fill={esDestino ? '#064E3B' : '#1E293B'}
                  stroke={esDestino ? '#10B981' : '#64748B'}
                  strokeWidth="2.2"
                  className={interactivo ? 'transition-all duration-150 group-hover:stroke-sky-400' : ''}
                />
              )}

              {/* Área táctil ampliada para móviles */}
              <circle cx={x} cy={y} r={27} fill="transparent" />

              {/* Coordenada */}
              <text
                x={x}
                y={y + 35}
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="700"
                fill={esSeleccionada ? '#38BDF8' : enMolino ? '#F59E0B' : '#94A3B8'}
              >
                {pos}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
