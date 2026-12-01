# SKYNET//MONITOR :: SWITCHBOARD

**Two instruments, one signal.** This is not a third dashboard: it **stores no data of its own**. It only reads the public JSON feeds of the other two projects and shows their real state.

**Languages:** [English](#english) · [Español](#español)

[![Live Demo](https://img.shields.io/badge/LIVE-DEMO-00ff41?style=for-the-badge&logo=githubpages&logoColor=white)](https://superdandi.github.io/skynet-hub/)

---

## English

### 🖥️ Choose your terminal

Two instruments, one signal. This page reads the public JSON of the other two projects and displays their live state. If a feed fails it shows `SIGNAL LOST` instead of fabricating numbers.

| Entry | Product | What it offers |
|---|---|---|
| `LIVE FEED` / `VISOR TÁCTICO` | [skynet-monitor-spa](https://superdandi.github.io/skynet-monitor-spa/) | Global threat level, incident feed, world map, themes and sirens |
| `CLASSIFIED DOSSIER` / `TERMINAL LITERARIO` | [skynet-monitor](https://superdandi.github.io/skynet-monitor/) | Dossiers, field notes, redactions and projections in EN/ES/FR |

Interface copy stays in English as terminal *chrome*; descriptions are in Spanish. Links are absolute so they work both locally and on Pages.

The pages are served from the same origin (`superdandi.github.io`), so the fetches need no CORS configuration and no API keys.

### Structure

```txt
site/
  index.html    markup and metadata
  styles.css    green-on-black terminal, responsive
  app.js        fetch both feeds + render state
  .nojekyll
.github/workflows/deploy.yml
```

### Run it locally

```bash
python -m http.server 8000 -d site
# http://localhost:8000
```

### Add a third signal

1. Copy an `<article class="record">` block in `site/index.html`.
2. Add the JSON URL to `FEEDS` and a `render...()` function in `site/app.js`.
3. Call `load(...)` with the new pair.

Each feed's state is written to `FEED A/B: ONLINE|SIGNAL LOST`.

### Deployment

Live: https://superdandi.github.io/skynet-hub/

Deploy runs on every push to `main` through the official Pages artifact actions. The site's Pages source must stay set to **GitHub Actions**.

---

## Español

### 🖥️ Elegí tu terminal

Dos instrumentos, una señal. Esta página sólo lee los JSON públicos de los otros dos proyectos y muestra su estado real. Si uno cae, marca `SIGNAL LOST` en vez de inventar números.

| Entrada | Producto | Qué ofrece |
|---|---|---|
| `LIVE FEED` / `VISOR TÁCTICO` | [skynet-monitor-spa](https://superdandi.github.io/skynet-monitor-spa/) | Nivel global, feed de incidentes, mapa, temas y sirenas |
| `CLASSIFIED DOSSIER` / `TERMINAL LITERARIO` | [skynet-monitor](https://superdandi.github.io/skynet-monitor/) | Dossiers, notas de campo, redacciones y proyecciones en EN/ES/FR |

Textos de interfaz en inglés como *chrome* de terminal, descripciones en español. Los enlaces son absolutos para que funcionen tanto en local como en Pages.

Las páginas se sirven desde el mismo origen (`superdandi.github.io`), así que los fetch no necesitan configuración de CORS ni API keys.

### Estructura

```txt
site/
  index.html    marcado y metadatos
  styles.css    terminal verde sobre negro, responsive
  app.js        fetch de los dos feeds + render de estado
  .nojekyll
.github/workflows/deploy.yml
```

### Ver en local

```bash
python -m http.server 8000 -d site
# http://localhost:8000
```

### Agregar una tercera señal

1. Copiar un `<article class="record">` en `site/index.html`.
2. Agregar la URL del JSON en `FEEDS` y una función `render...()` en `site/app.js`.
3. Llamar a `load(...)` con el nuevo par.

El estado de cada feed se escribe en `FEED A/B: ONLINE|SIGNAL LOST`.

### Deployment

Live: https://superdandi.github.io/skynet-hub/

El deploy corre en cada push a `main` mediante las acciones oficiales de artifact de Pages. La fuente de Pages del sitio debe quedar en **GitHub Actions**.
