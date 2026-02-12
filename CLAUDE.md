# Knowledge Graph Vizualizer

Github: https://github.com/romek-rozen/knowledge-graph-visualiser

## Projekt
Aplikacja webowa do tworzenia i podglądu interaktywnych grafów wiedzy (styl Mermaid Live Editor). Lewy panel: edytor JSON, prawy panel: wizualizacja D3.js z live preview.

## Stack
- Vanilla HTML/CSS/JS (bez frameworków, bez npm)
- D3.js v7 (z CDN)
- Moduły JS jako IIFE (`const Module = (() => { ... })()`)

## Struktura
```
css/
  variables.css        — zmienne CSS (kolory, spacing, fonty, cienie, transitions)
  base.css             — reset, body, layout
  toolbar.css          — toolbar i przyciski nawigacji
  editor.css           — panel edytora JSON, resizer
  graph.css            — panel grafu, elementy D3, legenda
  panels.css           — info panel, tooltip
  modals.css           — modale, formularze
  buttons.css          — warianty przycisków (primary, secondary, danger)
js/
  app.js               — punkt wejścia, init modułów
  graph-renderer.js    — rendering grafu D3.js (GraphRenderer)
  graph-editor.js      — CRUD węzłów, połączeń, kategorii (GraphEditor)
  info-panel.js        — panel info po kliknięciu węzła (InfoPanel)
  editor.js            — edytor JSON, parsowanie, status (Editor)
  toolbar.js           — przyciski: nowy/import/eksport (Toolbar)
  resizer.js           — przeciąganie granicy paneli (Resizer)
data/example-data.js   — dane przykładowe (EXAMPLE_DATA, NEW_GRAPH)
prompts/               — prompty do LLM (entity extraction, generowanie grafu)
```

## Konwencje
- Moduły komunikują się przez publiczne API (np. `Editor.loadData()`, `InfoPanel.show()`)
- Kolejność ładowania skryptów w index.html ma znaczenie (zależności)
- Język interfejsu: polski
- Bez npm/build — otwierasz index.html w przeglądarce i działa

## Format danych grafu (JSON)
```json
{
  "title": "string",
  "categories": { "key": { "label": "string", "color": "#hex" } },
  "nodes": [{ "id": "string", "label": "string", "category": "key", "description": "string", "salience": 0.85 }],
  "links": [{ "source": "node_id", "target": "node_id", "label": "string" }]
}
```

`salience` (0–1, opcjonalne) — istotność encji. Wpływa na rozmiar węzła w wizualizacji. Generowane przez prompt z metodologią entity extraction (prompt.md).



## Hosting
- **Repo**: `ssh://git@repo.nimblio.work:222/roman/grafy-wiedzy.git`
- **Live**: `https://pages.repo.nimblio.work/roman/grafy-wiedzy/`
- **Branch pages**: serwowany jako strona statyczna (Caddy + file_server)
- Push do `pages` → webhook → `git pull` → zmiany widoczne natychmiast
- Pamiętaj pushować do obu branchy: `git push origin main && git push origin main:pages`
