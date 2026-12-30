---
title: "Columns, tables and alignment"
url: "https://erw.one/apps/pmd-demo/demo/pages/layout/"
updated: "2026-12-29"
lang: "en"
---

# Columns, tables and alignment

Side-by-side blocks and tables that behave on every screen.

## Columns

::::columns 2
### Before
The original approach, in ordinary Markdown.
::::column
### After
The revised approach, next to it.
::::

::::columns 3
### One
A column can hold a list:

- first
- second
::::column
### Two
Or a callout:

> [!TIP]
> Columns scroll sideways on a narrow screen.
::::column
### Three
Or an image:

![A small cover image](../../assets/sample-image.png)
::::

::::columns 4
Four
::::column
short
::::column
columns
::::column
wide
::::

## Tables

:::table Alignment, code, links and an escaped pipe in a table {#alignment}
| Facet | Purpose | Sample pages |
| :--- | :---: | ---: |
| **Left aligned** | Centered | Right aligned |
| `code` in a cell | ==highlight== | [a link](../../pages/content/index.md) |
| A pipe, escaped | A \| B | 2 |
:::

### A wide table scrolls instead of breaking the page

| Surface | Where | Changes with | Shown by | Kept in | Reset by | Example | Note |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Theme | Whole reader | Toggle or config | Colors | Browser | Clearing site data | Dark | One per reader |
| Width | Content | Toggle | Column | Browser | Clearing site data | Full | Wide screens |
| Panels | Sides | Buttons, swipes | Layout | Session | Reload | Hidden | Phones swipe |

### A ragged table and a long cell

| Short | A long cell | Missing |
| --- | --- | --- |
| a | Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz, the longest name a German law has had |
| b | A sentence that wraps at word boundaries inside its column | c | extra |

### Merged cells, in HTML

<table>
<thead><tr><th rowspan="2">Hour</th><th colspan="2">Light on the ridge</th></tr><tr><th>East side</th><th>West side</th></tr></thead>
<tbody><tr><td>Dawn</td><td>Pink</td><td>Blue</td></tr><tr><td>Noon</td><td colspan="2">The same on both</td></tr><tr><td>Dusk</td><td>Violet</td><td>Orange</td></tr></tbody>
</table>

### A table that starts folded on a phone

<details open data-collapse-on-phone>
<summary>Beds, meals and months</summary>

| Hut | Beds | Meals | Open | Water | Stove | Phone signal |
| --- | --- | --- | --- | --- | --- | --- |
| Ridge hut | 18 | 3 | June to October | Yes | Yes | No |
| Lake cabin | 6 | 0 | All year | No | Yes | Yes |

</details>

## Rules

---

***
