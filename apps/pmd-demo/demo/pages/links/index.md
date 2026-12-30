---
title: "Links and addresses"
url: "https://erw.one/apps/pmd-demo/demo/pages/links/"
updated: "2026-12-29"
lang: "en"
---

# Links and addresses

Every way a page can point at another place, in the project and outside it.

## Pages and headings

| Leads to | Link |
| --- | --- |
| A page, by its ID | [Math](../../pages/math/index.md) |
| A heading of it | [Matrices, on the Math page](../../pages/math/index.md#matrices-sums-and-cases) |
| A place on this page | [Other sites](#other-sites) |
| A page, named by its own title | [Canvas](../../pages/canvas/index.md) |
| A heading, named by its own words | [Sets and symbols](../../pages/math/index.md#sets-and-symbols) |
| A caption, named by its number | [Figure 1](../../pages/images/index.md#cover) |
| A page, by a former ID (`aliases`) | [This page, once called "addresses"](../../pages/links/index.md) |

A reference-style link keeps its address apart: [the page graph][links-graph], with a title to read on hover.

[links-graph]: ../../pages/graph/index.md "How the pages relate"

## Wiki links

Obsidian's short forms: [Math](../../pages/math/index.md) by ID, [Page graph](../../pages/graph/index.md) by title in any case, [Display](../../pages/math/index.md#display) by a heading's words, [a board of cards](../../pages/canvas/index.md) with a text of its own, and [Pages and headings](#Pages%20and%20headings) on the same page.

## A heading with a `name` of its own {#own-name}

`{#own-name}` ends this heading, so [A heading with a `name` of its own](#own-name) keeps working when its words change.

## The same words twice

A repeated heading gets a number after its address: this is [the first](#the-same-words-twice).

## The same words twice

And this is [the second](#the-same-words-twice-1).

## Café, Кириллица, 日本語

An address keeps the letters of any script: [Café, Кириллица, 日本語](#café-кириллица-日本語).

## Addresses the reader answers

| Address | Leads to |
| --- | --- |
| [`#/tag/gallery`](#/tag/gallery) | Every page with a tag |
| [`#/journey/reading-tour`](#/journey/reading-tour) | A journey, started |
| [`#/figures`](#/figures) | Every figure, table and equation |
| [`#/print`](#/print) | This page, a branch or the whole project on paper |
| `?q=canvas` | The search, with its first result open |
| `?preview=1#/math` | A page alone, without the sidebar, the graph and the footer |

## Files

[The pocket guide](../../assets/guide.pdf) opens as the browser likes, and [the same file](../../assets/guide.pdf "download") is saved. A link titled `"text"` shows its file in the text viewer:

[A table as raw text](../../assets/surfaces.csv "text")

## Other sites {#other-sites}

A small arrow marks a link that leaves: [portable.md](https://portable.md/ "The home of the project"). A bare address becomes a link, https://portable.md/, and so does one in angle brackets, <https://portable.md/>, or an e-mail address, <hello@example.com>. `mailto:` gives it [other words](mailto:hello@example.com).

A picture can be a link too, with no arrow:

[![A ridge at noon](../../assets/ridge-noon.avif)](https://portable.md/)
