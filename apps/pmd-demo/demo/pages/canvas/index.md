---
title: "Canvas"
url: "https://erw.one/apps/pmd-demo/demo/pages/canvas/"
updated: "2026-12-29"
lang: "en"
---

# Canvas

A board of cards and connections, placed by hand. Pan, zoom and open the cards.

```canvas
{
  "nodes": [
    {
      "id": "g-content",
      "type": "group",
      "x": -40,
      "y": -40,
      "width": 540,
      "height": 440,
      "label": "Content",
      "color": "2"
    },
    {
      "id": "g-look",
      "type": "group",
      "x": 580,
      "y": -40,
      "width": 540,
      "height": 440,
      "label": "Look and navigation",
      "color": "5",
      "background": "assets/palette.svg",
      "backgroundStyle": "ratio"
    },
    {
      "id": "t-text",
      "type": "text",
      "text": "## Text\n\nMarks, lists, tasks, emoji.",
      "x": 0,
      "y": 20,
      "width": 230,
      "height": 130
    },
    {
      "id": "t-media",
      "type": "text",
      "text": "## Media\n\nImages, video, audio, documents.",
      "x": 260,
      "y": 20,
      "width": 230,
      "height": 130,
      "color": "4"
    },
    {
      "id": "t-diagrams",
      "type": "text",
      "text": "## Diagrams\n\n35 types, drawn live.",
      "x": 0,
      "y": 190,
      "width": 230,
      "height": 130
    },
    {
      "id": "f-image",
      "type": "file",
      "file": "assets/sample-image.png",
      "subpath": "#cover",
      "x": 260,
      "y": 180,
      "width": 230,
      "height": 170
    },
    {
      "id": "t-theme",
      "type": "text",
      "text": "## Theme\n\nAccent, skins and CSS.",
      "x": 620,
      "y": 20,
      "width": 230,
      "height": 130,
      "color": "6"
    },
    {
      "id": "l-graph",
      "type": "link",
      "url": "#/graph",
      "label": "Page graph",
      "x": 880,
      "y": 20,
      "width": 220,
      "height": 130
    },
    {
      "id": "l-tree",
      "type": "link",
      "url": "#/tree",
      "label": "Tree shapes",
      "x": 620,
      "y": 190,
      "width": 230,
      "height": 130
    },
    {
      "id": "t-reading",
      "type": "text",
      "text": "## Reading surface\n\nWidth, panels, previews.",
      "x": 880,
      "y": 190,
      "width": 220,
      "height": 130
    }
  ],
  "edges": [
    {
      "id": "e-text-media",
      "fromNode": "t-text",
      "toNode": "t-media",
      "fromSide": "right",
      "toSide": "left",
      "label": "same Markdown",
      "color": "3"
    },
    {
      "id": "e-media-image",
      "fromNode": "t-media",
      "toNode": "f-image",
      "fromSide": "bottom",
      "toSide": "top",
      "label": "files"
    },
    {
      "id": "e-diagrams-text",
      "fromNode": "t-diagrams",
      "toNode": "t-text",
      "fromSide": "top",
      "toSide": "bottom",
      "label": "text becomes drawing"
    },
    {
      "id": "e-media-theme",
      "fromNode": "t-media",
      "toNode": "t-theme",
      "fromSide": "right",
      "toSide": "left",
      "label": "colors follow the theme",
      "color": "5"
    },
    {
      "id": "e-theme-graph",
      "fromNode": "t-theme",
      "toNode": "l-graph",
      "fromSide": "right",
      "toSide": "left",
      "label": "accent",
      "toEnd": "none"
    },
    {
      "id": "e-tree-reading",
      "fromNode": "l-tree",
      "toNode": "t-reading",
      "fromSide": "right",
      "toSide": "left",
      "label": "reading",
      "fromEnd": "arrow"
    }
  ]
}
```

| Card | Holds |
| --- | --- |
| Text | Markdown |
| Link | A page route or an address |
| File | An image or document from the project |
| Group | A labeled region that contains other cards |

## A board of files

A file card shows its file as a page does: a table, a drawing, a sound or a film. A text card can hold a formula or a list, and carry a title.

```canvas
{
  "nodes": [
    { "id": "b-media", "type": "group", "x": -30, "y": -40, "width": 1130, "height": 380, "label": "Pictures and sound", "color": "#6b8fb3", "background": "assets/ridge-night.webp", "backgroundStyle": "cover" },
    { "id": "b-data", "type": "group", "x": -30, "y": 400, "width": 1130, "height": 460, "label": "Papers", "background": "assets/palette.svg", "backgroundStyle": "repeat" },
    { "id": "b-image", "type": "file", "file": "assets/ridge-dawn.jpg", "x": 0, "y": 20, "width": 330, "height": 250 },
    { "id": "b-film", "type": "file", "file": "assets/day.mp4", "x": 370, "y": 20, "width": 330, "height": 290 },
    { "id": "b-sound", "type": "file", "file": "assets/tones.mp3", "x": 740, "y": 20, "width": 330, "height": 150, "color": "4" },
    { "id": "b-note", "type": "text", "label": "A card with a title", "text": "- [x] $T^2 \\propto a^3$\n- [ ] **bold**, `code`", "x": 740, "y": 200, "width": 330, "height": 120, "color": "#e8833a" },
    { "id": "b-table", "type": "file", "file": "assets/surfaces.csv", "x": 0, "y": 450, "width": 500, "height": 380 },
    { "id": "b-drawing", "type": "file", "file": "assets/sketch.excalidraw", "x": 540, "y": 450, "width": 530, "height": 380 }
  ],
  "edges": [
    { "id": "b-1", "fromNode": "b-image", "toNode": "b-film", "label": "a day passes" },
    { "id": "b-2", "fromNode": "b-table", "toNode": "b-drawing", "color": "#e8833a" }
  ]
}
```
