# SKYNET//MONITOR :: SWITCHBOARD

Un índice de dos terminales. No es un tercer dashboard: **no guarda datos propios**.

Live: https://superdandi.github.io/skynet-hub/

## ES

Dos instrumentos, una señal. Esta página sólo lee los JSON públicos de los otros
dos proyectos y muestra su estado real. Si uno cae, marca `SIGNAL LOST` en vez
de inventar números.

| Entrada | Producto | Qué ofrece |
|---|---|---|
| `LIVE FEED` / `VISOR TÁCTICO` | [skynet-monitor-spa](https://superdandi.github.io/skynet-monitor-spa/) | Nivel global, feed de incidentes, mapa, temas y sirenas |
| `CLASSIFIED DOSSIER` / `TERMINAL LITERARIO` | [skynet-monitor](https://superdandi.github.io/skynet-monitor/) | Dossiers, notas de campo, redacciones y proyecciones en EN/ES/FR |

Textos de interfaz en inglés como *chrome* de terminal, descripciones en
español. Los enlaces son absolutos para que funcionen tanto en local como en Pages.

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

## EN

Two instruments, one signal. This page reads the public JSON of the other two
projects and displays their live state. If a feed fails it shows `SIGNAL LOST`
rather than fabricating numbers.

The pages are served from the same origin (`superdandi.github.io`), so the
fetches need no CORS configuration and no API keys.

Deploy runs on every push to `main` through the official Pages artifact
actions. Pages source must stay set to **GitHub Actions**.
