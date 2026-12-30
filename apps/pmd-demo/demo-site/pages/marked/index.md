---
title: "Marked"
url: "https://erw.one/apps/pmd-demo/demo-site/pages/marked/"
updated: "2026-12-29"
lang: "en"
---

# Marked

Marked turns Markdown into HTML.

| License | First file, compressed | Home |
| --- | --- | --- |
| MIT | 12 KB | [marked.js.org](https://marked.js.org/) |

## What it does here

Every page passes through Marked first. It reads the text once, from top to bottom, and gives a list of *tokens*: a heading, a paragraph, a list. It follows the CommonMark specification,[^source-commonmark] and its extensions add the callouts and the footnotes.

```js
import { marked } from "marked";

marked.parse("A page is **text** first.");
// <p>A page is <strong>text</strong> first.</p>
```

It is the only library a page of plain text needs.

[^source-commonmark]: John MacFarlane. CommonMark Spec. https://spec.commonmark.org/.
