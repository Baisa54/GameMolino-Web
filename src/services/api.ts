import { EstadoSalaDTO, ModoJuego, SesionSalaResponse } from '../types/game';

const BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8080').replace(/\/$/, '');

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
  });

  if (!res.ok) {
    let mensaje = `Error HTTP ${res.status}`;
    try {
      const body = await res.json();
      if (body?.error) {
        mensaje = body.error;
      }
    } catch {
      // mantener mensaje genérico
    }
    throw new Error(mensaje);
  }

  return res.json() as Promise<T>;
}

export async function verificarServidor(): Promise<boolean> {
  try {
    const res = await fetch(`${BASE_URL}/api/health`);
    return res.ok;
  } catch {
    return false;
  }
}

export function getApiBaseUrl(): string {
  return BASE_URL;
}

export function crearSala(alias: string, modo: ModoJuego): Promise<SesionSalaResponse> {
  return request<SesionSalaResponse>('/api/salas', {
    method: 'POST',
    body: JSON.stringify({ alias, modo }),
  });
}

export function unirseSala(codigo: string, alias: string): Promise<SesionSalaResponse> {
  return request<SesionSalaResponse>(`/api/salas/${encodeURIComponent(codigo.trim().toUpperCase())}/unirse`, {
    method: 'POST',
    body: JSON.stringify({ alias }),
  });
}

export function obtenerEstado(codigo: string): Promise<EstadoSalaDTO> {
  return request<EstadoSalaDTO>(`/api/salas/${encodeURIComponent(codigo)}`);
}

export function obtenerAdyacentes(codigo: string, posicion: string): Promise<string[]> {
  return request<string[]>(`/api/salas/${encodeURIComponent(codigo)}/adyacentes/${encodeURIComponent(posicion)}`);
}

export function ingresarFicha(codigo: string, token: string, posicion: string): Promise<EstadoSalaDTO> {
  return request<EstadoSalaDTO>(`/api/salas/${encodeURIComponent(codigo)}/ingresar`, {
    method: 'POST',
    body: JSON.stringify({ token, posicion }),
  });
}

export function moverFicha(codigo: string, token: string, desde: string, hasta: string): Promise<EstadoSalaDTO> {
  return request<EstadoSalaDTO>(`/api/salas/${encodeURIComponent(codigo)}/mover`, {
    method: 'POST',
    body: JSON.stringify({ token, desde, hasta }),
  });
}

export function eliminarFicha(codigo: string, token: string, posicion: string): Promise<EstadoSalaDTO> {
  return request<EstadoSalaDTO>(`/api/salas/${encodeURIComponent(codigo)}/eliminar`, {
    method: 'POST',
    body: JSON.stringify({ token, posicion }),
  });
}

export function rendirse(codigo: string, token: string): Promise<EstadoSalaDTO> {
  return request<EstadoSalaDTO>(`/api/salas/${encodeURIComponent(codigo)}/rendirse`, {
    method: 'POST',
    body: JSON.stringify({ token }),
  });
}

export function revancha(codigo: string, token: string): Promise<EstadoSalaDTO> {
  return request<EstadoSalaDTO>(`/api/salas/${encodeURIComponent(codigo)}/revancha`, {
    method: 'POST',
    body: JSON.stringify({ token }),
  });
}

export function suscribirEventos(
  codigo: string,
  onEstado: (estado: EstadoSalaDTO) => void,
  onConexionCambia?: (conectado: boolean) => void
): () => void {
  const source = new EventSource(`${BASE_URL}/api/salas/${encodeURIComponent(codigo)}/eventos`);

  source.addEventListener('estado', (ev) => {
    try {
      const parsed = JSON.parse((ev as MessageEvent<string>).data) as EstadoSalaDTO;
      onEstado(parsed);
      onConexionCambia?.(true);
    } catch {
      // ignorar payload malformado
    }
  });

  source.onopen = () => onConexionCambia?.(true);
  source.onerror = () => onConexionCambia?.(false);

  return () => {
    source.close();
  };
}
