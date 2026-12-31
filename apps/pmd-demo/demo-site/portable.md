<!--pmd
id: "home"
title: "Under the hood"
kind: "home"
seoTitle: "Under the hood of portable.md"
description: "The open-source libraries that draw a portable.md page: what each does, when it loads and how large it is."
updated: {"date":"2026-12-29"}
showUpdated: false
-->
<div class="hero">

# Eleven libraries, one page at a time

A portable.md page loads only what it shows. This site says what each library does, when it comes, and how heavy it is.

<p class="hero-links"><a href="#/marked">Start with text</a> <a href="#/everything">See them all</a></p>

</div>

| | |
| --- | --- |
| :gear: **Text** | [Marked](#/marked), [Highlight.js](#/highlight), [KaTeX](#/katex) |
| :gear: **Pictures** | [Mermaid](#/mermaid), [Excalidraw](#/excalidraw), [model-viewer](#/model_viewer) |
| :gear: **Data** | [Observable Plot](#/plot), [MapLibre GL](#/maplibre), [PDF.js](#/pdfjs) |
| :gear: **Layout** | [d3-force-3d](#/force), [Paged.js](#/paged) |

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

<!--pmd
id: "group_text"
title: "Text"
parent: "home"
kind: "folder"
updated: {"date":"2026-12-29"}
-->

<!--pmd
id: "marked"
title: "Marked"
parent: "group_text"
tags: ["text", "parser"]
updated: {"date":"2026-12-29"}
-->
# Marked

Marked turns Markdown into HTML.

| License | First file, compressed | Home |
| --- | --- | --- |
| MIT | 12 KB | [marked.js.org](https://marked.js.org/) |

## What it does here

Every page passes through Marked first. It reads the text once, from top to bottom, and gives a list of *tokens*: a heading, a paragraph, a list. It follows the CommonMark specification,[@commonmark] and its extensions add the callouts and the footnotes.

```js
import { marked } from "marked";

marked.parse("A page is **text** first.");
// <p>A page is <strong>text</strong> first.</p>
```

It is the only library a page of plain text needs.

<!--pmd
id: "highlight"
title: "Highlight.js"
parent: "group_text"
tags: ["text", "color"]
updated: {"date":"2026-12-29"}
-->
# Highlight.js

Highlight.js colors source code.

| License | First file, compressed | Home |
| --- | --- | --- |
| BSD-3-Clause | 247 KB | [highlightjs.org](https://highlightjs.org/) |

## What it does here

Highlight.js knows the words and the punctuation of nearly two hundred languages, and wraps each piece of code in a class that a stylesheet can color.

```python
def greet(name: str) -> str:
    return f"Hello, {name}"   # a comment, quieter than the rest
```

A page without code does not load it.

<!--pmd
id: "katex"
title: "KaTeX"
parent: "group_text"
tags: ["text", "math"]
updated: {"date":"2026-12-29"}
-->
# KaTeX

KaTeX sets mathematics.

| License | First file, compressed | Home |
| --- | --- | --- |
| MIT | 64 KB | [katex.org](https://katex.org/) |

## What it does here

KaTeX sets formulas as TeX does, without a server and without moving the page after it is drawn.

$$
\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}
$$

Its fonts are files of their own, so a formula costs only the letters it uses.

<!--pmd
id: "group_pictures"
title: "Pictures"
parent: "home"
kind: "folder"
updated: {"date":"2026-12-29"}
-->

<!--pmd
id: "mermaid"
title: "Mermaid"
parent: "group_pictures"
tags: ["diagram", "text"]
updated: {"date":"2026-12-29"}
-->
# Mermaid

Mermaid draws diagrams from text.

| License | First file, compressed | Home |
| --- | --- | --- |
| MIT | 1,327 KB | [mermaid.js.org](https://mermaid.js.org/) |

## What it does here

A diagram written as text can be corrected like text, compared and searched.

```mermaid
sequenceDiagram
  Page->>Mermaid: a block of text
  Mermaid->>Page: a drawing
  Reader->>Page: another theme
  Page->>Mermaid: the same text
  Mermaid->>Page: the drawing, in new colors
```

It is the heaviest of the libraries, so it waits until a diagram comes near the screen.

<!--pmd
id: "excalidraw"
title: "Excalidraw"
parent: "group_pictures"
tags: ["diagram", "drawing"]
updated: {"date":"2026-12-29"}
-->
# Excalidraw

Excalidraw draws by hand.

| License | First file, compressed | Home |
| --- | --- | --- |
| MIT | 126 KB | [excalidraw.com](https://excalidraw.com/) |

## What it does here

Excalidraw keeps a drawing as a list of shapes, not as pixels. The reader turns the list into a sharp picture, in the colors of the theme, whose words can be selected and searched.

> [!TIP]
> A drawing whose shapes carry links is a map of a site.

<!--pmd
id: "model_viewer"
title: "model-viewer"
parent: "group_pictures"
tags: ["space"]
updated: {"date":"2026-12-29"}
-->
# model-viewer

model-viewer turns 3D models.

| License | First file, compressed | Home |
| --- | --- | --- |
| Apache-2.0 | 235 KB | [modelviewer.dev](https://modelviewer.dev/) |

## What it does here

One HTML element holds a scene, a camera and a light. It reads glTF, the format that museums, shops and game studios use to exchange models, and carries three.js inside.

| Gesture | Does |
| --- | --- |
| Drag | Turns the model |
| Wheel, or two fingers | Comes closer |
| Right drag | Moves it aside |

<!--pmd
id: "group_data"
title: "Data"
parent: "home"
kind: "folder"
updated: {"date":"2026-12-29"}
-->

<!--pmd
id: "plot"
title: "Observable Plot"
parent: "group_data"
tags: ["data"]
updated: {"date":"2026-12-29"}
-->
# Observable Plot

Observable Plot draws charts.

| License | First file, compressed | Home |
| --- | --- | --- |
| ISC | 59 KB | [observablehq.com/plot](https://observablehq.com/plot/) |

## What it does here

Plot describes a chart as marks on scales: a bar for each row, a line through them, an axis for each measure.

```chart
{
  "title": "Weight of each library's first file, compressed",
  "data": "assets/libraries.csv",
  "mark": "bar",
  "x": { "field": "library", "label": "Library" },
  "y": { "field": "kilobytes", "label": "Kilobytes" },
  "horizontal": true,
  "sort": "descending",
  "height": 340
}
```

<!--pmd
id: "maplibre"
title: "MapLibre GL"
parent: "group_data"
tags: ["data", "space"]
updated: {"date":"2026-12-29"}
-->
# MapLibre GL

MapLibre GL draws maps.

| License | First file, compressed | Home |
| --- | --- | --- |
| BSD-3-Clause | 251 KB | [maplibre.org](https://maplibre.org/) |

## What it does here

MapLibre draws a map with the graphics card, from shapes rather than from pictures, so it stays sharp at every zoom and can tilt, turn and become a globe.

```map
{
  "projection": "globe",
  "legend": false,
  "layers": [{ "file": "assets/places.csv", "color": "#8b7cf6", "size": 9, "label": "{name}", "popup": "{note}" }]
}
```

<!--pmd
id: "pdfjs"
title: "PDF.js"
parent: "group_data"
tags: ["document"]
updated: {"date":"2026-12-29"}
-->
# PDF.js

PDF.js reads PDF files.

| License | First file, compressed | Home |
| --- | --- | --- |
| Apache-2.0 | 126 KB | [mozilla.github.io/pdf.js](https://mozilla.github.io/pdf.js/) |

## What it does here

PDF.js comes from Mozilla, and shows PDF files in Firefox. Here it draws them on every browser alike, phones included, with a text layer over the picture so that words can be selected.

A second file, its *worker*, does the reading away from the page, which keeps scrolling meanwhile.

<!--pmd
id: "group_space"
title: "Layout"
parent: "home"
kind: "folder"
updated: {"date":"2026-12-29"}
-->

<!--pmd
id: "force"
title: "d3-force-3d"
parent: "group_space"
tags: ["space"]
updated: {"date":"2026-12-29"}
-->
# d3-force-3d

d3-force-3d arranges the page graph.

| License | First file, compressed | Home |
| --- | --- | --- |
| MIT | 3 KB | [github.com/vasturiano/d3-force-3d](https://github.com/vasturiano/d3-force-3d) |

## What it does here

The graph of pages has no given shape. Each page pushes the others away, each link pulls two pages together, and after a few hundred small steps the drawing settles. In [the graph](#/home) of this site, the four groups drift apart by themselves.

It weighs three kilobytes: the smallest library here moves the most.

## On the graphics card

Where the browser has WebGPU, [d3-force-3d-webgpu](https://github.com/erw-1/d3-force-3d-webgpu) takes over. It is the same library, by the author of portable.md, with its forces computed on the graphics card: thousands of pages settle without holding up the one being read. In the graph's full screen, a switch goes from one to the other.

<!--pmd
id: "paged"
title: "Paged.js"
parent: "group_space"
tags: ["document"]
updated: {"date":"2026-12-29"}
-->
# Paged.js

Paged.js cuts pages for paper.

| License | First file, compressed | Home |
| --- | --- | --- |
| MIT | 130 KB | [pagedjs.org](https://pagedjs.org/) |

## What it does here

A screen scrolls; paper does not. Paged.js cuts a long page into sheets, puts a footnote on the sheet that calls it, and writes the page numbers of the table of contents.

It loads only when someone prints.

<!--pmd
id: "everything"
title: "Everything at once"
parent: "home"
updated: {"date":"2026-12-29"}
-->
# Everything at once

:::table Eleven libraries, measured on 29 December 2026 {#all}
| Library | License | First file, compressed |
| --- | --- | ---: |
| [d3-force-3d](#/force) | MIT | 3 KB |
| [Marked](#/marked) | MIT | 12 KB |
| [Observable Plot](#/plot) | ISC | 59 KB |
| [KaTeX](#/katex) | MIT | 64 KB |
| [Excalidraw](#/excalidraw) | MIT | 126 KB |
| [PDF.js](#/pdfjs) | Apache-2.0 | 126 KB |
| [Paged.js](#/paged) | MIT | 130 KB |
| [model-viewer](#/model_viewer) | Apache-2.0 | 235 KB |
| [Highlight.js](#/highlight) | BSD-3-Clause | 247 KB |
| [MapLibre GL](#/maplibre) | BSD-3-Clause | 251 KB |
| [Mermaid](#/mermaid) | MIT | 1,327 KB |
:::

The size is that of the first file, as the network carries it. Several libraries fetch more as they need it: Mermaid a file for each kind of diagram, PDF.js its worker, KaTeX its fonts.

## The pages, by tag

{{pages tag="text" view="table"}}

<!--pmd
id: "terms"
title: "Glossary"
parent: "home"
kind: "glossary"
updated: {"date":"2026-12-29"}
showUpdated: false
-->
# Glossary

This page is left out of the sidebar; the footer leads to it.

## CDN

A network of servers that keeps copies of files close to the people who ask for them.

## Token

Aliases: tokens

A piece of text a parser has recognized: a heading, a word in bold, a list.

## Worker

A script that runs beside the page, so that a long task does not stop it from scrolling.

<!--pmd
id: "sources"
title: "References"
parent: "home"
kind: "references"
updated: {"date":"2026-12-29"}
showUpdated: false
-->
# References

## commonmark

<!-- pmd-reference: {"id":"commonmark","type":"webpage","title":"CommonMark Spec","author":[{"family":"MacFarlane","given":"John"}],"URL":"https://spec.commonmark.org/"} -->

The definition of Markdown that most parsers follow.
