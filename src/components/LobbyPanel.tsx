import React, { useState } from 'react';
import { Bot, Users, ArrowRight, Wifi, WifiOff, RefreshCw } from 'lucide-react';
import { ModoJuego } from '../types/game';

interface LobbyPanelProps {
  codigoInicial?: string;
  servidorOnline: boolean | null;
  cargando: boolean;
  onReintentarPing: () => void;
  onCrearSala: (alias: string, modo: ModoJuego) => void;
  onUnirseSala: (codigo: string, alias: string) => void;
}

export const LobbyPanel: React.FC<LobbyPanelProps> = ({
  codigoInicial = '',
  servidorOnline,
  cargando,
  onReintentarPing,
  onCrearSala,
  onUnirseSala,
}) => {
  const [alias, setAlias] = useState('');
  const [codigoSala, setCodigoSala] = useState(codigoInicial);

  const aliasValido = alias.trim().length > 0;

  return (
    <div className="max-w-3xl mx-auto mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Columna izquierda: Perfil y Modos */}
      <div className="rounded-2xl border border-[#283548] bg-[#131C31] p-6 shadow-xl flex flex-col gap-5">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs font-bold tracking-wider uppercase text-sky-400">Nueva Partida</span>
            <span
              className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-semibold ${
                servidorOnline === true
                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                  : servidorOnline === false
                  ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                  : 'bg-slate-700/40 text-slate-300'
              }`}
            >
              {servidorOnline === true ? (
                <>
                  <Wifi className="w-3.5 h-3.5" /> API Online
                </>
              ) : servidorOnline === false ? (
                <>
                  <WifiOff className="w-3.5 h-3.5" /> Despertando API
                </>
              ) : (
                'Verificando API...'
              )}
            </span>
          </div>
          <h2 className="text-xl font-bold text-white">Elegí tu alias y modo</h2>
          <p className="text-sm text-slate-400 mt-1">
            Reglas completas de Nine Men&apos;s Morris ejecutadas en el backend Java.
          </p>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
            Tu alias
          </label>
          <input
            type="text"
            maxLength={24}
            value={alias}
            onChange={(e) => setAlias(e.target.value)}
            placeholder="Ej: Salvador"
            className="w-full rounded-xl bg-[#0B1120] border border-[#283548] px-3.5 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-500"
          />
        </div>

        <div className="space-y-2.5">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Modo Solitario (IA)</div>
          <button
            type="button"
            disabled={!aliasValido || cargando}
            onClick={() => onCrearSala(alias, 'BOT_FACIL')}
            className="w-full flex items-center justify-between rounded-xl bg-teal-600 hover:bg-teal-500 disabled:opacity-45 disabled:cursor-not-allowed px-4 py-3 font-semibold text-white transition"
          >
            <span className="flex items-center gap-2.5">
              <Bot className="w-5 h-5" /> Jugar vs Bot Fácil
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            disabled={!aliasValido || cargando}
            onClick={() => onCrearSala(alias, 'BOT_INTERMEDIO')}
            className="w-full flex items-center justify-between rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-45 disabled:cursor-not-allowed px-4 py-3 font-semibold text-white transition"
          >
            <span className="flex items-center gap-2.5">
              <Bot className="w-5 h-5" /> Jugar vs Bot Intermedio
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {servidorOnline === false && (
          <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 p-3 text-xs text-amber-200 flex items-center justify-between gap-2">
            <span>En hosting gratuito el primer arranque puede tardar ~40 s.</span>
            <button
              type="button"
              onClick={onReintentarPing}
              className="shrink-0 inline-flex items-center gap-1 font-semibold underline hover:text-white"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Reintentar
            </button>
          </div>
        )}
      </div>

      {/* Columna derecha: Multijugador PvP */}
      <div className="rounded-2xl border border-[#283548] bg-[#131C31] p-6 shadow-xl flex flex-col justify-between gap-5">
        <div className="space-y-4">
          <span className="text-xs font-bold tracking-wider uppercase text-violet-400">Multijugador en vivo (SSE)</span>
          <h2 className="text-xl font-bold text-white">Jugá contra un amigo</h2>
          <p className="text-sm text-slate-400">
            Creá una sala PvP y compartile el código o enlace directo para jugar en tiempo real desde otro dispositivo.
          </p>

          <button
            type="button"
            disabled={!aliasValido || cargando}
            onClick={() => onCrearSala(alias, 'PVP')}
            className="w-full flex items-center justify-between rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-45 disabled:cursor-not-allowed px-4 py-3 font-semibold text-white transition"
          >
            <span className="flex items-center gap-2.5">
              <Users className="w-5 h-5" /> Crear sala PvP (Blancas)
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="border-t border-[#283548] pt-5 space-y-3">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Unirse con código (Negras)</div>
          <div className="flex gap-2">
            <input
              type="text"
              maxLength={8}
              value={codigoSala}
              onChange={(e) => setCodigoSala(e.target.value.toUpperCase())}
              placeholder="CÓDIGO (ej. A7K2MP)"
              className="flex-1 rounded-xl bg-[#0B1120] border border-[#283548] px-3.5 py-2.5 text-slate-100 uppercase tracking-widest placeholder-slate-500 focus:outline-none focus:border-violet-500"
            />
            <button
              type="button"
              disabled={!aliasValido || codigoSala.trim().length < 4 || cargando}
              onClick={() => onUnirseSala(codigoSala, alias)}
              className="rounded-xl bg-slate-700 hover:bg-slate-600 disabled:opacity-45 disabled:cursor-not-allowed px-4 py-2.5 font-semibold text-white transition"
            >
              Entrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
