---
title: "Page graph"
url: "https://erw.one/apps/pmd-demo/demo/pages/graph/"
updated: "2026-12-29"
lang: "en"
---

# Page graph

The graph draws the relationships between pages: hierarchy, tags, journeys and links. It changes whenever the project changes shape, which is why this demo has so many shapes.

## Open it

Use the graph in the utility panel, or press <kbd>G</kbd> for the fullscreen graph. Drag a node, pan and zoom, then open a page from it. None of that rewrites the Markdown.

## What you are looking at

| You see | Because |
| --- | --- |
| A grey outlined node | A [simple folder](../../pages/tree/index.md) |
| A node tinted with the accent color | A page with nothing below it |
| A diamond labeled `#gallery (14)` | A tag shared by more than five pages becomes a hub; click it to open the tag's page |
| Lines between the pages tagged `visual` | A tag with five pages or fewer links them directly; rest the pointer on one to see the tags |
| Dashed gray lines when you hover a page | Markdown links between pages |
| Directed lines | The steps of a journey |
| A house, an **a** and an arrow | The Home, [Glossary](../../pages/demo_glossary/index.md) and [References](../../pages/demo_references/index.md) pages |

## Fullscreen controls

Under **Graph display** in the fullscreen view:

- **Expand all** opens every folded branch.
- **2D** arranges the whole graph as a fern, so the size of every branch is visible at a glance. It is flat: drag to pan it like a map. The small graph follows.
- **GPU / CPU** chooses where the layout is computed.
- The slider beside **Page names** enlarges the names from 100% to 200%.
- The checkboxes show or hide tag links, Markdown page links and journey links.

## Smaller graphs inside a page

A page query can draw a graph of just the pages it selects. This one shows the pages of the Content tour:

- [Text and typography](../../pages/text/index.md)
- [Callouts and spoilers](../../pages/callouts/index.md)
- [Code](../../pages/code/index.md)

And this one the children of Content:

- [Text and typography](../../pages/text/index.md)
- [Links and addresses](../../pages/links/index.md)
- [Callouts and spoilers](../../pages/callouts/index.md)
- [Columns, tables and alignment](../../pages/layout/index.md)
- [Code](../../pages/code/index.md)
- [Code that runs](../../pages/running/index.md)
- [Math](../../pages/math/index.md)
- [Diagrams](../../pages/diagrams/index.md)
- [Media](../../pages/media/index.md)
- [Page queries](../../pages/queries/index.md)
- [Canvas](../../pages/canvas/index.md)
- [Footnotes, citations and glossary terms](../../pages/notes/index.md)
- [Transclusion](../../pages/transclusion/index.md)
- [Presentation](../../pages/presentation/index.md)
- [HTML and embedded pages](../../pages/html/index.md)
- [Scripts and the Power API](../../pages/power/index.md)
- [Captions and cross-references](../../pages/captions/index.md)
