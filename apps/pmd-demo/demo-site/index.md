---
title: "Under the hood"
description: "The open-source libraries that draw a portable.md page: what each does, when it loads and how large it is."
url: "https://erw.one/apps/pmd-demo/demo-site/"
updated: "2026-12-29"
lang: "en"
---

<div class="hero">

# Eleven libraries, one page at a time

A portable.md page loads only what it shows. This site says what each library does, when it comes, and how heavy it is.

<p class="hero-links"><a href="./pages/marked/index.md">Start with text</a> <a href="./pages/everything/index.md">See them all</a></p>

</div>

| | |
| --- | --- |
| :gear: **Text** | [Marked](./pages/marked/index.md), [Highlight.js](./pages/highlight/index.md), [KaTeX](./pages/katex/index.md) |
| :gear: **Pictures** | [Mermaid](./pages/mermaid/index.md), [Excalidraw](./pages/excalidraw/index.md), [model-viewer](./pages/model_viewer/index.md) |
| :gear: **Data** | [Observable Plot](./pages/plot/index.md), [MapLibre GL](./pages/maplibre/index.md), [PDF.js](./pages/pdfjs/index.md) |
| :gear: **Layout** | [d3-force-3d](./pages/force/index.md), [Paged.js](./pages/paged/index.md) |

## What loads, and when

```mermaid
flowchart LR
  Open[A page opens] --> Text[Marked draws the text]
  Text --> Code{Code or math?}
  Code -- yes --> HK[Highlight.js, KaTeX]
  Text --> Near{A viewer near the screen?}
  Near -- yes --> Viewers[Mermaid, Plot, MapLibre...]
```

## Follow a page

[How a page is drawn](#/journey/one-page) goes from the text to its diagrams in four steps.
