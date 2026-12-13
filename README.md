# El Molino — Frontend Web (`GameMolino-Web`)

[![Deploy Pages](https://github.com/Baisa54/GameMolino-Web/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/Baisa54/GameMolino-Web/actions/workflows/deploy-pages.yml)

Interfaz web interactiva en **React + TypeScript + Vite + Tailwind CSS** para jugar **El Molino (*Nine Men's Morris*)** desde el navegador, conectada mediante **REST + Server-Sent Events (SSE)** al backend Java en [**`Baisa54/GameMolino`**](https://github.com/Baisa54/GameMolino).

---

## Características

- **Tablero SVG interactivo:** 24 casillas con las **4 líneas diagonales** visibles, resaltado dorado de molinos activos, selección en azul y destinos adyacentes libres en verde.
- **Modo Solitario vs IA:** enfrentate al **Bot Fácil** o **Bot Intermedio** (`Strategy` en el backend Java).
- **Multijugador en vivo (PvP):** creá una sala, compartí el código o enlace directo (`?sala=CODIGO`) y jugá en tiempo real vía **SSE**.
- **100% compatible con hosting gratuito:** preparado tanto para **GitHub Pages** (workflow incluido) como para **Vercel / Netlify** (`vercel.json`).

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

## Despliegue gratuito

### Opción A — Vercel / Netlify
1. Importar este repositorio desde Vercel o Netlify.
2. Configurar variable de entorno `VITE_API_URL` apuntando a la URL pública de tu backend en Render (sin barra final).

### Opción B — GitHub Pages (incluido)
1. En **Settings → Pages**, elegir **Source: GitHub Actions**.
2. En **Settings → Secrets and variables → Actions → Variables**, crear `VITE_API_URL` con la URL pública del backend en Render.
3. Cada push a `main` compila y publica automáticamente en `https://baisa54.github.io/GameMolino-Web/`.

---

## Autor

**Salvador Baez** — [@Baisa54](https://github.com/Baisa54)
