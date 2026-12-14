import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Flag,
  HelpCircle,
  LogOut,
  RotateCcw,
  Trophy,
} from 'lucide-react';
import { BoardSVG } from './components/BoardSVG';
import { HudBar } from './components/HudBar';
import { LobbyPanel } from './components/LobbyPanel';
import { RulesModal } from './components/RulesModal';
import * as api from './services/api';
import { EstadoSalaDTO, ModoJuego, SesionSalaResponse } from './types/game';

export function App() {
  const codigoUrl = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('sala')?.toUpperCase() || '';
  }, []);

  const [servidorOnline, setServidorOnline] = useState<boolean | null>(null);
  const [sesion, setSesion] = useState<SesionSalaResponse | null>(null);
  const [estado, setEstado] = useState<EstadoSalaDTO | null>(null);
  const [seleccionada, setSeleccionada] = useState<string | null>(null);
  const [destinosValidos, setDestinosValidos] = useState<string[]>([]);
  const [cargando, setCargando] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiado, setCopiado] = useState(false);
  const [reglasAbiertas, setReglasAbiertas] = useState(false);

  const pingServidor = useCallback(async () => {
    setServidorOnline(null);
    const ok = await api.verificarServidor();
    setServidorOnline(ok);
  }, []);

  useEffect(() => {
    pingServidor();
  }, [pingServidor]);

  // Suscripción SSE para actualizar automáticamente la sala (clave en PvP)
  useEffect(() => {
    if (!sesion?.codigo) return;
    const unsubscribe = api.suscribirEventos(sesion.codigo, (nuevoEstado) => {
      setEstado(nuevoEstado);
    });
    return () => unsubscribe();
  }, [sesion?.codigo]);

  const mostrarError = (err: unknown) => {
    const texto = err instanceof Error ? err.message : 'Ocurrió un error inesperado.';
    setErrorMsg(texto);
    setTimeout(() => setErrorMsg((prev) => (prev === texto ? null : prev)), 4000);
  };

  const handleCrearSala = async (alias: string, modo: ModoJuego) => {
    setCargando(true);
    setErrorMsg(null);
    try {
      const nueva = await api.crearSala(alias, modo);
      setSesion(nueva);
      setEstado(nueva.estado);
      setSeleccionada(null);
      setDestinosValidos([]);
      setServidorOnline(true);
    } catch (err) {
      mostrarError(err);
    } finally {
      setCargando(false);
    }
  };

  const handleUnirseSala = async (codigo: string, alias: string) => {
    setCargando(true);
    setErrorMsg(null);
    try {
      const unida = await api.unirseSala(codigo, alias);
      setSesion(unida);
      setEstado(unida.estado);
      setSeleccionada(null);
      setDestinosValidos([]);
      setServidorOnline(true);
    } catch (err) {
      mostrarError(err);
    } finally {
      setCargando(false);
    }
  };

  const esMiTurno = Boolean(
    sesion &&
      estado &&
      !estado.esperandoOponente &&
      estado.fase !== 'FINALIZADO' &&
      ((sesion.miBando === 'BLANCAS' && estado.turno === estado.jugadorBlancas) ||
        (sesion.miBando === 'NEGRAS' && estado.turno === estado.jugadorNegras))
  );

  const handleClickCasilla = async (pos: string) => {
    if (!sesion || !estado || cargando) return;
    if (estado.esperandoOponente) return;
    if (estado.fase === 'FINALIZADO') return;

    if (!esMiTurno) {
      mostrarError(new Error('Esperá tu turno.'));
      return;
    }

    setCargando(true);
    try {
      if (estado.modoEliminar) {
        const nuevo = await api.eliminarFicha(sesion.codigo, sesion.token, pos);
        setEstado(nuevo);
        setSeleccionada(null);
        setDestinosValidos([]);
        return;
      }

      if (estado.fase === 'PRIMERA_FASE') {
        const nuevo = await api.ingresarFicha(sesion.codigo, sesion.token, pos);
        setEstado(nuevo);
        setSeleccionada(null);
        setDestinosValidos([]);
        return;
      }

      if (estado.fase === 'SEGUNDA_FASE') {
        const propietario = estado.tablero[pos];
        if (!seleccionada) {
          if (propietario === sesion.miBando) {
            const adyacentes = await api.obtenerAdyacentes(sesion.codigo, pos);
            setSeleccionada(pos);
            setDestinosValidos(adyacentes);
          } else {
            mostrarError(new Error('Seleccioná una de tus fichas para mover.'));
          }
          return;
        }

        if (seleccionada === pos) {
          setSeleccionada(null);
          setDestinosValidos([]);
          return;
        }

        if (propietario === sesion.miBando) {
          const adyacentes = await api.obtenerAdyacentes(sesion.codigo, pos);
          setSeleccionada(pos);
          setDestinosValidos(adyacentes);
          return;
        }

        const origen = seleccionada;
        const nuevo = await api.moverFicha(sesion.codigo, sesion.token, origen, pos);
        setEstado(nuevo);
        setSeleccionada(null);
        setDestinosValidos([]);
      }
    } catch (err) {
      mostrarError(err);
    } finally {
      setCargando(false);
    }
  };

  const handleRendirse = async () => {
    if (!sesion || cargando) return;
    setCargando(true);
    try {
      const nuevo = await api.rendirse(sesion.codigo, sesion.token);
      setEstado(nuevo);
      setSeleccionada(null);
      setDestinosValidos([]);
    } catch (err) {
      mostrarError(err);
    } finally {
      setCargando(false);
    }
  };

  const handleRevancha = async () => {
    if (!sesion || cargando) return;
    setCargando(true);
    try {
      const nuevo = await api.revancha(sesion.codigo, sesion.token);
      setEstado(nuevo);
      setSeleccionada(null);
      setDestinosValidos([]);
    } catch (err) {
      mostrarError(err);
    } finally {
      setCargando(false);
    }
  };

  const copiarInvitacion = async () => {
    if (!sesion) return;
    const base = window.location.origin + window.location.pathname;
    const link = `${base}?sala=${sesion.codigo}`;
    await navigator.clipboard.writeText(link);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  };

  const textoGuia = () => {
    if (!estado) return '';
    if (estado.fase === 'FINALIZADO') {
      return `Partida finalizada. Ganador: ${estado.ganador}.`;
    }
    if (estado.esperandoOponente) {
      return 'Compartí el enlace o código de sala para que el segundo jugador se una con Negras.';
    }
    if (!esMiTurno) {
      return `Esperando la jugada de ${estado.turno}...`;
    }
    if (estado.modoEliminar) {
      return '¡Formaste un molino! Hacé clic sobre una ficha rival (las de molino están protegidas si hay otras libres).';
    }
    if (estado.fase === 'PRIMERA_FASE') {
      return 'Hacé clic en cualquier casilla libre para colocar una ficha.';
    }
    return 'Hacé clic en una ficha propia para ver en verde sus destinos adyacentes libres y luego elegí el destino.';
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-100 flex flex-col">
      {/* Header */}
      <header className="border-b border-[#1E293B] bg-[#0F172A]/90 backdrop-blur sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={`${import.meta.env.BASE_URL}logo.png`}
              alt="El Molino"
              className="w-9 h-9 rounded-lg object-cover shadow-md shadow-sky-500/20"
            />
            <div>
              <h1 className="font-extrabold tracking-tight text-white leading-none">EL MOLINO</h1>
              <span className="text-[11px] text-slate-400">Nine Men&apos;s Morris · Web + Java API</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setReglasAbiertas(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#283548] bg-[#131C31] hover:bg-[#1E293B] px-3 py-1.5 text-xs font-semibold text-slate-200 transition"
            >
              <HelpCircle className="w-4 h-4 text-sky-400" /> Reglas
            </button>
            {sesion && (
              <button
                type="button"
                onClick={() => {
                  setSesion(null);
                  setEstado(null);
                  setSeleccionada(null);
                  setDestinosValidos([]);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#283548] bg-[#131C31] hover:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-300 transition"
              >
                <LogOut className="w-4 h-4" /> Salir de sala
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Notificación de error */}
      {errorMsg && (
        <div className="fixed bottom-4 right-4 z-50 rounded-xl border border-rose-500/40 bg-rose-950/95 px-4 py-3 text-sm font-medium text-rose-100 shadow-2xl">
          {errorMsg}
        </div>
      )}

      {/* Contenido Principal */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-5">
        {!sesion || !estado ? (
          <LobbyPanel
            codigoInicial={codigoUrl}
            servidorOnline={servidorOnline}
            cargando={cargando}
            onReintentarPing={pingServidor}
            onCrearSala={handleCrearSala}
            onUnirseSala={handleUnirseSala}
          />
        ) : (
          <div className="space-y-4">
            <HudBar estado={estado} miBando={sesion.miBando} />

            {/* Banner de invitación PvP */}
            {estado.esperandoOponente && (
              <div className="rounded-xl border border-sky-500/40 bg-sky-950/30 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                <div className="text-sm">
                  Código de sala:{' '}
                  <strong className="font-mono text-base tracking-widest text-sky-300 bg-[#0B1120] px-2.5 py-1 rounded-md ml-1">
                    {sesion.codigo}
                  </strong>
                </div>
                <button
                  type="button"
                  onClick={copiarInvitacion}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-white transition"
                >
                  {copiado ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copiado ? 'Enlace copiado' : 'Copiar enlace de invitación'}
                </button>
              </div>
            )}

            {/* Banner de ganador */}
            {estado.fase === 'FINALIZADO' && (
              <div className="rounded-xl border border-amber-500/50 bg-amber-950/30 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-amber-200 font-bold">
                  <Trophy className="w-5 h-5 text-amber-400" />
                  <span>¡Partida terminada! Ganador: {estado.ganador}</span>
                </div>
                <button
                  type="button"
                  onClick={handleRevancha}
                  disabled={cargando}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 px-4 py-2 text-xs font-bold text-white transition"
                >
                  <RotateCcw className="w-4 h-4" /> Jugar Revancha
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Panel lateral izquierdo */}
              <aside className="lg:col-span-3 rounded-2xl border border-[#283548] bg-[#131C31] p-4 space-y-4">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Acción actual
                  </div>
                  <div className="rounded-xl border border-[#283548] bg-[#1E293B] p-3 text-sm text-slate-100 leading-relaxed">
                    {textoGuia()}
                  </div>
                </div>

                {seleccionada && (
                  <div className="flex items-center justify-between text-xs bg-sky-500/10 border border-sky-500/30 rounded-lg px-3 py-2">
                    <span className="text-sky-300 font-semibold">
                      Origen: {seleccionada} ({destinosValidos.length} libres)
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSeleccionada(null);
                        setDestinosValidos([]);
                      }}
                      className="text-slate-300 underline hover:text-white"
                    >
                      Limpiar
                    </button>
                  </div>
                )}

                <div className="text-xs text-slate-400 space-y-1 border-t border-[#283548] pt-3">
                  <div className="font-semibold text-slate-300 mb-1">Indicadores</div>
                  <div>• Azul: ficha seleccionada</div>
                  <div>• Verde: destinos válidos</div>
                  <div>• Dorado: molino activo</div>
                </div>

                {estado.fase !== 'FINALIZADO' && !estado.esperandoOponente && (
                  <button
                    type="button"
                    onClick={handleRendirse}
                    disabled={cargando}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-rose-900/90 hover:bg-rose-800 border border-rose-700/50 px-4 py-2.5 text-sm font-bold text-white transition"
                  >
                    <Flag className="w-4 h-4" /> Rendirse
                  </button>
                )}
              </aside>

              {/* Tablero Central */}
              <div className="lg:col-span-6">
                <BoardSVG
                  tablero={estado.tablero}
                  posicionesEnMolino={estado.posicionesEnMolino}
                  seleccionada={seleccionada}
                  destinosValidos={destinosValidos}
                  interactivo={esMiTurno && !cargando}
                  onClickCasilla={handleClickCasilla}
                />
              </div>

              {/* Registro de eventos */}
              <aside className="lg:col-span-3 rounded-2xl border border-[#283548] bg-[#131C31] p-4 flex flex-col h-[420px] lg:h-[540px]">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Registro de eventos
                </div>
                <div className="flex-1 overflow-y-auto rounded-xl border border-[#283548] bg-[#0B1120] p-3 space-y-1.5 text-xs text-slate-300">
                  {estado.historial.length === 0 ? (
                    <span className="text-slate-500">Esperando jugadas...</span>
                  ) : (
                    estado.historial.map((linea, idx) => (
                      <div key={idx} className="leading-snug">
                        • {linea}
                      </div>
                    ))
                  )}
                </div>
              </aside>
            </div>
          </div>
        )}
      </main>

      <RulesModal abierto={reglasAbiertas} onCerrar={() => setReglasAbiertas(false)} />
    </div>
  );
}

export default App;
