---
title: "Theme, accent and custom CSS"
url: "https://erw.one/apps/pmd-demo/demo/pages/theme/"
updated: "2026-12-29"
lang: "en"
---

# Theme, accent and custom CSS

A few settings in the project's `pmd.json` change the whole reader. A few reader controls change it for one visitor.

## The visitor's choice

Press <kbd>T</kbd> to cycle light and dark. A project picks the first theme with `theme`; a visitor keeps their own choice afterwards.

The icon beside the project's title can change with it: this project has one for each theme (`site.icon` and `site.iconDark`).

## The accent

This project's accent is `#e8833a`. The reader mixes it into the canvas to make a ramp, and every link, tint and highlight draws from it:

<div class="demo-ramp">
<span style="background:var(--color-accent-25percent)">25%</span>
<span style="background:var(--color-accent-50percent)">50%</span>
<span style="background:var(--color-accent-75percent)">75%</span>
<span style="background:var(--color-accent);color:#1e1e1e">100%</span>
</div>

![The same ramp, drawn as an SVG image](../../assets/palette.svg)

<label class="demo-accent">Pick any color and the whole reader follows. Nothing is saved: <input type="color" class="demo-accent-input" value="#e8833a" aria-label="Accent color"></label>

<script>
(() => {
  const input = document.querySelector('#content .demo-accent-input')
  if (!input) return
  const root = document.documentElement
  const current = getComputedStyle(root).getPropertyValue('--color-accent').trim()
  if (/^#[0-9a-f]{6}$/i.test(current)) input.value = current
  input.addEventListener('input', () => root.style.setProperty('--color-accent', input.value))
})()
</script>

## Skins from one stylesheet

`style.css` can override any variable below. These panels are scoped copies of the reader's tokens, so four palettes sit side by side on one page.

<div class="demo-skins">
<div class="demo-skin">
<strong>This project</strong>
<p>Body text with an <span class="demo-link">accent link</span> and <code>code</code>.</p>
<span class="demo-chip">gallery</span> <span class="demo-chip">visual</span>
</div>
<div class="demo-skin midnight">
<strong>Midnight</strong>
<p>Body text with an <span class="demo-link">accent link</span> and <code>code</code>.</p>
<span class="demo-chip">gallery</span> <span class="demo-chip">visual</span>
</div>
<div class="demo-skin paper">
<strong>Paper</strong>
<p>Body text with an <span class="demo-link">accent link</span> and <code>code</code>.</p>
<span class="demo-chip">gallery</span> <span class="demo-chip">visual</span>
</div>
<div class="demo-skin terminal">
<strong>Terminal</strong>
<p>Body text with an <span class="demo-link">accent link</span> and <code>code</code>.</p>
<span class="demo-chip">gallery</span> <span class="demo-chip">visual</span>
</div>
</div>

```css
:root {
  --color-main-dark: #17131f;  /* the dark canvas */
  --color-accent: #e8833a;     /* links, tints, highlights */
  --r-md: 12px;                /* corner radius */
}
```

## The variables

| Variable | What it changes |
| --- | --- |
| `--color-main-dark`, `--color-main-light` | The dark and light canvas |
| `--color-text` | Text and, mixed in, every neutral surface and edge |
| `--color-accent` | Tints, lines, the page graph and highlights |
| `--color-accent-text` | Links and other words in the accent. The reader makes it from the accent, only as dark or as light as each theme needs |
| `--color-note`, `--color-important`, `--color-success`, `--color-warning`, `--color-danger` | The callout colors |
| `--font-ui`, `--font-code` | Interface and code typefaces |
| `--r-sm`, `--r-md` | Corner radii |
| `--w-sidebar`, `--w-util` | The width of the two side panels |
| `--h-header` | The height of the header |

## Text direction

Text direction follows the language. A whole project sets it with `site.dir`; a single block can carry its own.

<div dir="rtl" lang="ar">النص يتدفق من اليمين إلى اليسار، والصفحة تتبع اتجاه اللغة.</div>

<div dir="rtl" lang="he">הטקסט זורם מימין לשמאל.</div>

## Logo, favicon and emoji

`icon` with `showLogo` puts an image in the header, and `showFavicon` uses it as the tab icon. `emoji` adds project emoji such as :demo:. Both come from files in the project.

## Reader options

`reader` in `pmd.json` decides which parts of the reader appear and how it reads. This project sets its footer, the Print button and the background maps; every other option keeps its default.

| Option | What it controls |
| --- | --- |
| `footerText`, `footerLinks` | A line of text and up to five links under every page |
| `seeAlso`, `seeAlsoLimit`, `seeAlsoTags` | Related pages, how many, and the tags they share |
| `pageNav`, `journeyPrompt` | Previous, parent, first-child and next links, and the offer to follow a journey |
| `breadcrumbs`, `toc`, `graph`, `search`, `themeToggle`, `print`, `showUpdated`, `titleTags` | Each part of the reader, shown or hidden |
| `headerCollapse` | A top bar that slides away while a page is read and comes back on the way up |
| `headerLinks` | Up to three links in the top bar, such as the project's repository, with the GitHub mark, a link sign or one of the project's images, and a repository's stars and forks |
| `searchButton` | A search button in the top bar that opens a search field and shows the results in place of the page: off on a computer, on on a phone |
| `sidebarHome`, `glossaryPage`, `referencesPage`, `figuresPage` | Whether the sidebar's page list starts with the home page, and whether it lists the glossary, references and figures pages |
| `journalRecent` | How many of the journal's latest entries the sidebar lists at the top of the journal page; 0 lists none. |
| `journalCalendar` | Whether the journal page shows its activity calendar: a year of days shaded by the words written. |
| `phone` | What differs on a phone: a true or false for any of the options above that can be shown or hidden, such as `toc` or `graph`; the rest follow the computer |
| `tocTitle` | What the table of contents is called: contents, on this page, in this article or outline |
| `graphView` | Whether the page graph starts in space (`3d`) or as a flat tree (`2d`) |
| `font`, `density`, `readingWidth` | Typeface, spacing and the column width a visitor starts with |
| `inlineTags`, `linkPreviews`, `glossaryHighlights`, `imageZoom`, `codeCopy`, `headingLinks`, `externalIcon`, `externalNewTab`, `baseMaps` | The small behaviors of the page text, each on or off |
| `pageNumbers`, `headingNumbers` | A number before each page title and heading, written as an example of the numbers you want (for example `I.1.1 {title}` and `{page}.1.1 {title}`) |
| `numberColor` | The color of those numbers, among the ones readable on both themes |
| `figureFormat`, `tableFormat`, `equationFormat` | The label in front of a numbered figure, table or equation caption |

## On paper

Print the page, or save it as a PDF, and the reader switches to ink on white with a black accent.
