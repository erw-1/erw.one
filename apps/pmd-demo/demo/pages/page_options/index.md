---
title: "Per-page options"
url: "https://erw.one/apps/pmd-demo/demo/pages/page_options/"
updated: "2026-12-29"
lang: "en"
---

# Per-page options

A few lines in a page's header change how that page behaves. This project uses each one somewhere.

| Header | Effect | See it here |
| --- | --- | --- |
| `kind: "folder"` | A navigation-only folder with no body | [The deep chain](../../pages/tree/index.md) |
| `kind: "glossary"`, `kind: "references"` | Shared terms and sources, with their own graph symbols | [Glossary](../../pages/demo_glossary/index.md), [References](../../pages/demo_references/index.md) |
| `kind: "figures"`, `kind: "journal"` | An introduction above the list of figures; dated entries with a calendar | In other projects |
| `aliases: ["addresses"]` | A former ID that still leads to the page | [Links and addresses](../../pages/links/index.md) |
| `presentation: "h2"` | Offers **Present**, which turns sections into slides (split at `h1`, `h2`, `h3` or `---`) | [Presentation](../../pages/presentation/index.md), [Slides between rules](../../pages/slides_rules/index.md) |
| `headingNumbers: "1.1 {title}"` | Numbers this page's headings, whatever the project does | This page |
| `showUpdated: false` | Hides the "Last updated" line | Every hub page |
| `updated: {"date":"…","note":"…"}` | Shows the date and a short note | Under the title of this page |
| `seoTitle`, `description`, `image`, `imageAlt` | The page's own title, text and picture for search engines and shared links | The home page |
| `noindex: true` | Asks search engines to skip the page | [Everything, back to back](../../pages/stress/) |
| `title: ":book: Name"` | Draws an emoji in the sidebar, the breadcrumb, search and links | [Content](../../pages/content/index.md) and [Look and navigation](../../pages/look/index.md) |
| `tags: ["…"]` | Group pages for queries, the graph and **See also** | The gallery pages |

The three tours are not in any header: journeys are listed in the project's `pmd.json`, each an ID, a title and its pages in order.

## A header, as source

````md
<!--pmd
id: "example"
title: "An example page"
parent: "home"
tags: ["gallery","visual"]
updated: {"date":"2026-10-05","note":"Added the example"}
-->
# An example page
````
