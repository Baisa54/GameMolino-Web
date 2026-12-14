# El Molino — Frontend Web (`GameMolino-Web`)

[![Jugar Online](https://img.shields.io/badge/Jugar%20Online-GitHub%20Pages-059669?logo=githubpages&logoColor=white)](https://baisa54.github.io/GameMolino-Web/)
[![Deploy Pages](https://github.com/Baisa54/GameMolino-Web/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/Baisa54/GameMolino-Web/actions/workflows/deploy-pages.yml)

Interfaz web interactiva en **React + TypeScript + Vite + Tailwind CSS** para jugar **El Molino (*Nine Men's Morris*)** desde el navegador, conectada mediante **REST + Server-Sent Events (SSE)** al backend Java en [**`Baisa54/GameMolino`**](https://github.com/Baisa54/GameMolino).

- **Sitio web en vivo:** https://baisa54.github.io/GameMolino-Web/
- **Backend API (Render):** https://game-molino-api.onrender.com/api/health

> [!NOTE]
> El backend corre en el plan gratuito de Render; tras 15 minutos sin actividad entra en reposo y la primera petición puede demorar entre 30 y 50 segundos en responder mientras despierta.

---

## Características

- **Tablero SVG interactivo:** 24 casillas con las **4 líneas diagonales** visibles, resaltado dorado de molinos activos, selección en azul y destinos adyacentes libres en verde.
- **Modo Solitario vs IA:** enfrentate al **Bot Fácil** o **Bot Intermedio** (`Strategy` en el backend Java).
- **Multijugador en vivo (PvP):** creá una sala, compartí el código o enlace directo (`?sala=CODIGO`) y jugá en tiempo real vía **SSE**.
- **Despliegue automático gratuito:** compilado y publicado directamente con **GitHub Actions + GitHub Pages**.

---

## Desarrollo local

```bash
# 1. Copiar variables de entorno y apuntar al backend Java (:8080 por defecto)
cp .env.example .env

# 2. Instalar dependencias y levantar servidor de desarrollo
npm install
npm run dev
```

Compilación de producción:

```bash
npm run build
```

---

## Configuración en GitHub Pages

1. En **Settings → Secrets and variables → Actions → Variables**, `VITE_API_URL` apunta a `https://game-molino-api.onrender.com`.
2. Cada push a `main` ejecuta `.github/workflows/deploy-pages.yml` y actualiza automáticamente `https://baisa54.github.io/GameMolino-Web/`.

---

## Autor

**Salvador Baez** — [@Baisa54](https://github.com/Baisa54)
