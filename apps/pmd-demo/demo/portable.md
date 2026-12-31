<!--pmd
id: "home"
title: "portable.md demo"
kind: "home"
updated: {"date":"2026-12-29"}
showUpdated: false
seoTitle: "portable.md demo"
description: "A visual tour of everything the portable.md reader can show: text, callouts, tables, code, math, 35 diagram types, media, Canvas, queries, and every way to change the reader's look and navigation."
image: "assets/ridge.webp"
imageAlt: "A mountain ridge at dusk, mirrored in a lake"
-->
# Everything you can display

This project shows what the **portable.md** reader can put on a page, and what you can change about how the reader looks and moves. One Markdown file and a handful of small files make all of it. Nothing here is a screenshot.

{{pages parent="home" view="cards"}}

::::columns 3
## Content
Text, callouts, tables, code, math, diagrams, media, queries, Canvas and more.

[Start with text](#/text) · [All content](#/content)
::::column
## Look and navigation
Theme, table of contents, tree, page graph and the reading surface.

[Start with the theme](#/theme) · [All of it](#/look)
::::column
## Take a tour
Three short paths through the pages, a few steps each.

[Content tour](#/journey/content-tour) · [Look and feel tour](#/journey/look-and-feel-tour) · [Reading tour](#/journey/reading-tour)
::::

## Try these first

- Press <kbd>G</kbd> for the fullscreen page graph, then <kbd>T</kbd> to switch theme.
- Press <kbd>?</kbd> for every keyboard shortcut, or <kbd>/</kbd> to search.
- Open [Everything, back to back](#/stress): the whole project on one page.

## The pages on one graph

{{pages tag="gallery" view="graph"}}

:::info
This project only shows. To learn how to write any of it, read the field guide that comes with [portable.md](https://portable.md/).
:::

<!--pmd
id: "content"
title: ":book: Content"
parent: "home"
updated: {"date":"2026-12-29"}
showUpdated: false
description: "Seventeen kinds of content a portable.md page can hold."
-->
# What a page can hold

Seventeen kinds of content, one page each. Follow the [Content tour](#/journey/content-tour) or choose a card.

{{pages parent="content" view="cards"}}

<!--pmd
id: "text"
title: "Text and typography"
parent: "content"
tags: ["gallery"]
updated: {"date":"2026-12-29"}
-->
# Text and typography

Inline marks, paragraph flow, lists, tasks and emoji.

## Inline marks

**Bold** · *italic* · ***both*** · ++underline++ · ~~retired~~ · ==highlight== · ||spoiler|| · H~2~O · x^2^ · `code` · <kbd>Ctrl</kbd>+<kbd>K</kbd>

-# Subtext sits quietly beneath a main idea.

A comment between double percent signs stays in the source and never reaches readers: %%like this one%%.

%%
A block comment can hold several lines.
%%

The marks nest: ==**bold inside a highlight**==, ++underline with `code` inside++, **bold with ==a highlight== and H~2~O**, and ||a spoiler hiding **bold**, `code` and [a link](#/content)||.

## Paragraph flow

A soft break keeps the line in the same paragraph.  
This line follows two trailing spaces.

> A quotation keeps its own voice, and can run to a second paragraph.
>
> That second paragraph stays inside the quotation.

<left>Left aligned</left>

<center>Centered</center>

<right>Right aligned</right>

---

## Lists and tasks

- An unordered item
  - A nested item
    - A third level
- Another item

1. A first step
2. A second step
   1. A sub-step
3. A third step

- [x] A completed task, saved in the source
- [ ] An open task, saved in the source
- [?] A reader checkbox: click it, it is not saved

Boxes also stand in a line or a cell: [x] booked, [ ] packed, [?] ready to go.

1) A list can count with a parenthesis
2) and keep the caret's own marks: `*`, `+` and `-` all start a bullet

## Emoji :sparkles:

Built-in :rocket: :sparkles: :books: :tada: and a project emoji :demo: from `emoji`, in headings too. Raw unicode passes through: 🚀 🎉 and joined sequences such as 👩‍🚀 and 👨‍👩‍👧‍👦.

## Variables

This project is {{project.title}}, this page is {{page.title}}, and {{product}} {{version}} come from `variables`. In code they stay as written: `{{product}}`.

## Edge cases that stay quiet

Escaped markup stays literal: \*not italic\*, \==not highlighted\==, \`not code\`.

Delimiters around nothing are not marks: `== ==` stays == ==, `^ ^` stays ^ ^, `++ ++` stays ++ ++.

Strikethrough keeps its tildes: ~~struck~~ next to H~2~O.

A very long unbroken string wraps inside the column instead of widening the page: Pneumonoultramicroscopicsilicovolcanoconiosis_and_then_some_more_characters_without_any_spaces_to_break_on.

## Reading measure

Good typography is mostly a matter of line length and rhythm. The reader sets text in a column of about seventy characters, because eyes lose their place on lines much longer than that. On a wide screen, the reading-width button lets the column use the whole window; on a phone, the column simply fills the screen.

Headings, quotes and lists keep their own spacing, so a page that mixes them still reads as one voice. Try the width button, then come back to this paragraph.

<!--pmd
id: "links"
title: "Links and addresses"
parent: "content"
aliases: ["addresses"]
updated: {"date":"2026-12-29"}
-->
# Links and addresses

Every way a page can point at another place, in the project and outside it.

## Pages and headings

| Leads to | Link |
| --- | --- |
| A page, by its ID | [Math](#/math) |
| A heading of it | [Matrices, on the Math page](#/math#matrices-sums-and-cases) |
| A place on this page | [Other sites](#other-sites) |
| A page, named by its own title | [](#/canvas) |
| A heading, named by its own words | [](#/math#sets-and-symbols) |
| A caption, named by its number | [](#/images#cover) |
| A page, by a former ID (`aliases`) | [This page, once called "addresses"](#/addresses) |

A reference-style link keeps its address apart: [the page graph][links-graph], with a title to read on hover.

[links-graph]: #/graph "How the pages relate"

## Wiki links

Obsidian's short forms: [[math]] by ID, [[Page graph]] by title in any case, [[math#Display]] by a heading's words, [[canvas|a board of cards]] with a text of its own, and [[#Pages and headings]] on the same page.

## A heading with a `name` of its own {#own-name}

`{#own-name}` ends this heading, so [](#own-name) keeps working when its words change.

## The same words twice

A repeated heading gets a number after its address: this is [the first](#the-same-words-twice).

## The same words twice

And this is [the second](#the-same-words-twice-1).

## Café, Кириллица, 日本語

An address keeps the letters of any script: [](#café-кириллица-日本語).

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

[The pocket guide](assets/guide.pdf) opens as the browser likes, and [the same file](assets/guide.pdf "download") is saved. A link titled `"text"` shows its file in the text viewer:

[A table as raw text](assets/surfaces.csv "text")

## Other sites {#other-sites}

A small arrow marks a link that leaves: [portable.md](https://portable.md/ "The home of the project"). A bare address becomes a link, https://portable.md/, and so does one in angle brackets, <https://portable.md/>, or an e-mail address, <hello@example.com>. `mailto:` gives it [other words](mailto:hello@example.com).

A picture can be a link too, with no arrow:

[![A ridge at noon](assets/ridge-noon.avif)](https://portable.md/)

<!--pmd
id: "callouts"
title: "Callouts and spoilers"
parent: "content"
tags: ["gallery"]
updated: {"date":"2026-12-29"}
-->
# Callouts and spoilers

Asides with the right weight, and content that waits to be asked for.

## Alerts

> [!NOTE]
> Background worth keeping nearby.

> [!TIP]
> A practical improvement.

> [!IMPORTANT]
> A prerequisite or a key constraint.

> [!WARNING]
> A consequential problem to avoid.

> [!CAUTION]
> A risk that needs attention before acting.

> [!TIP] Text after the marker is the title
> As in Obsidian. GitHub shows the marker line as text instead.

> [!question] Obsidian's other kinds take the nearest color
> `question`, `todo`, `example`, `quote`, `bug` and the rest, in any case. An alias such as `faq` also titles its box.

> [!faq]- A folded callout
> A `-` after the marker starts it closed, with the spoiler's arrow.

> [!tip]+ A callout that folds, open at first
> A `+` after the marker lets a reader close it.

- A callout can stand in a list:
  > [!WARNING]
  > Its item goes on after it.

> [!NOTE] One inside another
> The outer callout.
>
> > [!IMPORTANT]
> > The inner one, with its own color.

:::spoiler Every other kind Obsidian has

> [!abstract]
> `abstract`, `summary`, `tldr`: a Note.

> [!summary]
> The same color, under its own name.

> [!tldr]
> And its third name.

> [!info]
> `info` and `todo`: a Note.

> [!todo]
> Something left to do.

> [!help]
> `question`, `help`, `faq`: a Note.

> [!example]
> `example`: a Note.

> [!quote]
> `quote` and `cite`: a Note.

> [!cite]
> A source, quoted.

> [!success]
> `success`, `check`, `done`, `hint`: a Tip.

> [!check]
> Verified.

> [!done]
> Finished.

> [!hint]
> A nudge.

> [!attention]
> `attention`: a Warning.

> [!failure]
> `failure`, `fail`, `missing`, `danger`, `error`, `bug`: a Caution.

> [!fail]
> It did not work.

> [!missing]
> Not found.

> [!danger]
> Stop here.

> [!error]
> Something broke.

> [!bug]
> Known, and not fixed.

> [!anything-else]
> A kind nobody knows is a Note.

:::

## Callout blocks

:::info
A callout holds **Markdown** and several blocks:

- a list
- with `code`

| And | a table |
| --- | --- |
| inside | the callout |
:::

:::success
A verified outcome.
:::

:::important A titled block
A key constraint. HackMD has no `:::important`; portable.md reads it like `> [!IMPORTANT]`.
:::

:::warning
A longer warning, with normal Markdown inside.
:::

:::danger
A concrete danger, not decorative red.
:::

## Spoilers

:::spoiler Click to reveal
Spoiler blocks are disclosure controls, not privacy controls.

```js
const answer = 6 * 7
```
:::

:::spoiler A spoiler holding a callout
:::success
A callout inside a spoiler.
:::
Text after the inner callout stays in the spoiler.
:::

Inline spoilers hide a word: the answer is ||forty-two||.

## Raw HTML disclosure

<details>
<summary>A plain details element</summary>
<p>The browser's own <code>details</code> and <code>summary</code> elements work as well, and look and open exactly like a spoiler block.</p>
</details>

## Quotations

> The reader keeps quotations visually quiet.
>
> > A nested quotation sits one level deeper.

<!--pmd
id: "layout"
title: "Columns, tables and alignment"
parent: "content"
tags: ["gallery"]
updated: {"date":"2026-12-29"}
-->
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

![A small cover image](assets/sample-image.png)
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
| `code` in a cell | ==highlight== | [a link](#/content) |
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

<!--pmd
id: "code"
title: "Code"
parent: "content"
tags: ["gallery"]
updated: {"date":"2026-09-30"}
-->
# Code

Fenced blocks are highlighted by language and have a copy button. They are shown, not run; two kinds can also run, on [Code that runs](#/running).

## A dozen languages

```js
const pages = ["text", "code", "math"]
console.log(pages.map(title => title.toUpperCase()).join(" / "))
```

```python
def tour(stops):
    for number, stop in enumerate(stops, start=1):
        print(f"{number}. {stop}")
```

```ts
interface Page { id: string; tags: string[] }
const home: Page = { id: "home", tags: [] }
```

```bash
for file in assets/*.png; do
  echo "$file: $(wc -c < "$file") bytes"
done
```

```json
{ "title": "Everything", "accent": "#e8833a" }
```

```yaml
reader:
  theme: dark
  accent: "#e8833a"
```

```html
<figure>
  <img src="assets/sample-image.png" alt="A cover" width="160">
  <figcaption>Raw HTML in a code block stays text.</figcaption>
</figure>
```

```css
.demo-skin { --color-accent: #e8833a; border-radius: var(--r-md); }
```

```sql
SELECT title, updated FROM pages WHERE tags LIKE '%gallery%' ORDER BY updated DESC;
```

```rust
fn main() {
    let tags = ["gallery", "visual"];
    println!("{}", tags.join(", "));
}
```

```go
package main

import "fmt"

func main() { fmt.Println("hello, reader") }
```

```diff
- "accent": "#30a0c7",
+ "accent": "#e8833a",
```

## Aliases and plain text

`py` and `sh` are aliases for Python and Bash. A fence with no language stays plain:

```
No language: no highlighting, same spacing,
    and   the   whitespace   is   kept.
```

## A fence that contains a fence

````md
```js
console.log("a fence inside a fence")
```
````

## A wide block scrolls

```text
This line is deliberately far wider than the reading column so the block scrolls sideways instead of stretching the page or wrapping: 0123456789 0123456789 0123456789 0123456789 0123456789 0123456789 0123456789 0123456789
```

## Inline code

Use `inline code` for names, `a` `b` `c` side by side, and ``a `backtick` inside`` with a longer run.

<!--pmd
id: "running"
title: "Code that runs"
parent: "content"
updated: {"date":"2026-12-29"}
-->
# Code that runs

Two kinds of code block can do something here, without a server: Python runs when you press **Run**, and live cells run by themselves.

## Python, when you press Run

These results were saved with the page. Press **Run**, the triangle beside Copy, and roll again: every run gives other dice. The first run downloads Python, about 6 MB.

```python
import random
from collections import Counter

rolls = [random.randint(1, 6) + random.randint(1, 6) for _ in range(2000)]
for total, count in sorted(Counter(rolls).items()):
    print(f"{total:>2} {'█' * round(count / 12)} {count}")
```

<!-- pmd:outputs code=15e9e2ac -->

```text
 2 █████ 65
 3 █████████ 105
 4 ████████████ 149
 5 ████████████████████ 240
 6 ██████████████████████ 270
 7 ██████████████████████████ 309
 8 ████████████████████████ 283
 9 ███████████████████ 228
10 ████████████████ 188
11 █████████ 109
12 ████ 54
```

<!-- /pmd:outputs -->

Blocks share their variables, so this one reads your `rolls`. Run it after the first.

```python
from statistics import mean

print(f"{len(rolls)} rolls, {mean(rolls):.2f} on average")
print(f"{rolls.count(7) / len(rolls):.1%} were sevens")
```

<!-- pmd:outputs code=bcda4f8d -->

```text
2000 rolls, 7.03 on average
15.4% were sevens
```

<!-- /pmd:outputs -->

What you run stays on your screen: opening the page again shows the saved results.

## Live cells

Move the sliders. The flower is a cell that uses both values, so it draws itself again each time one changes.

```ojs
viewof waves = Inputs.range([2, 12], {label: "Waves", step: 1, value: 5})
```

```ojs
viewof turns = Inputs.range([1, 7], {label: "Turns", step: 1, value: 2})
```

```ojs
Plot.plot({
  width: 320, height: 320, axis: null, x: {domain: [-1, 1]}, y: {domain: [-1, 1]},
  ariaLabel: "A flower drawn from the two sliders",
  marks: [Plot.line(d3.range(0, 720 * turns + 1, 2).map(degrees => degrees * Math.PI / 180), {
    x: a => Math.cos(waves / turns * a) * Math.cos(a),
    y: a => Math.cos(waves / turns * a) * Math.sin(a),
    stroke: "var(--color-accent)", strokeWidth: 2
  })]
})
```

## A cell that reads a file

The rows come from `assets/weather.csv`, the file behind the [Charts](#/charts) page. Here the code is shown too (`echo`).

```ojs
viewof measure = Inputs.radio(new Map([["Rain (mm)", "rain_mm"], ["Temperature (°C)", "temp_c"]]), {label: "Show", value: "rain_mm"})
```

```ojs echo
Plot.plot({
  height: 220,
  x: {label: null, domain: [...new Set(weather.map(d => d.month))]},
  y: {label: null, grid: true},
  color: {legend: true},
  marks: [
    Plot.ruleY([0]),
    Plot.lineY(weather, {x: "month", y: measure, stroke: "station", marker: true, tip: true})
  ]
})
```

```ojs echo
weather = FileAttachment("assets/weather.csv").csv({typed: true})
```

The chart uses `weather` before the cell that loads it: cells run in the order they need one another, not the order on the page.

## Ordinary JavaScript

A `js run` cell shows what it gives to `display`:

```js run
const phrase = view(Inputs.text({label: "Type here", value: "Change this sentence"}));
```

```js run
const words = phrase.split(/\s+/).filter(Boolean);
display(html`<p><strong>${phrase.length}</strong> characters, <strong>${words.length}</strong> words, longest: <strong>${d3.greatest(words, word => word.length) ?? "none"}</strong></p>`);
```

With `echo` a cell shows its code too, and `ts run` takes TypeScript:

```ts run echo
interface Step { from: string; to: string; climb: number }
const steps: Step[] = [
  { from: "Bridge", to: "Spring", climb: 240 },
  { from: "Spring", to: "Shoulder", climb: 410 },
  { from: "Shoulder", to: "Summit", climb: 290 }
];
const total: number = d3.sum(steps, step => step.climb);
display(`${total} m of climbing, in ${steps.length} steps`);
```

## Cells that change by themselves

A cell can follow the clock, the theme or the width of the page:

```ojs
md`It is **${new Date(now).toLocaleTimeString("en")}**, on a ${dark ? "dark" : "light"} page ${Math.round(width)} pixels wide.`
```

One that yields shows each value in turn:

```ojs echo
moon = {
  const phases = ["🌑", "🌒", "🌓", "🌔", "🌕", "🌖", "🌗", "🌘"];
  for (let i = 0; ; i++) yield Promises.delay(700, html`<span style="font-size:3rem;line-height:1.2">${phases[i % 8]}</span>`);
}
```

A `mutable` value can be changed by another cell:

```ojs
mutable steps_taken = 0
```

```ojs
Inputs.button([["One step up", () => ++mutable steps_taken], ["Back to the hut", () => (mutable steps_taken = 0)]], {label: "Walk"})
```

```ojs
html`<progress max="12" value="${steps_taken}"></progress> ${steps_taken} of 12 steps`
```

A notebook file (`.ipynb`) is shown without running, on [Documents and data](#/documents).

<!--pmd
id: "math"
title: "Math"
parent: "content"
tags: ["gallery"]
updated: {"date":"2026-12-29"}
-->
# Math

KaTeX formulas, inline and display, with prices left alone.

## Inline

The mass–energy relation $E=mc^2$ stays in the sentence, and so does a braced number ${2+3}$. Prices such as $5 to $10 remain text.

## Display

:::equation {#quadratic}
$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$
:::

$$
\begin{aligned}
f(x) &= x^2 + 1 \\
f'(x) &= 2x \\
\int_0^1 f(x)\,dx &= \tfrac{4}{3}
\end{aligned}
$$

## Matrices, sums and cases

$$
A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}, \qquad
\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}
$$

$$
|x| = \begin{cases} x & \text{if } x \ge 0 \\ -x & \text{otherwise} \end{cases}
$$

## A number, colors and a box

$$
\textcolor{#e8833a}{T^2} = \frac{4\pi^2}{GM}\,a^3 \tag{Kepler}
$$

$$
\boxed{e^{i\pi} + 1 = 0} \qquad \underbrace{1 + 2 + \cdots + n}_{n\ \text{terms}} = \frac{n(n+1)}{2}
$$

## A formula wider than the page

It scrolls by itself, and the page stays where it is.

$$
\cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \frac{x^6}{6!} + \frac{x^8}{8!} - \frac{x^{10}}{10!} + \frac{x^{12}}{12!} - \frac{x^{14}}{14!} + \frac{x^{16}}{16!} - \frac{x^{18}}{18!} + \frac{x^{20}}{20!} - \frac{x^{22}}{22!} + \frac{x^{24}}{24!} - \frac{x^{26}}{26!} + \cdots
$$

## In a table, and in a heading: $a^2 + b^2$

| Shape | Area |
| --- | --- |
| Disc | $\pi r^2$ |
| Triangle | $\frac{1}{2}bh$ |

## Sets and symbols

$\mathbb{R} \subset \mathbb{C}$, $\forall \epsilon > 0\ \exists \delta > 0$, $\binom{n}{k}$, $\sqrt[3]{27} = 3$, $\vec{v} \cdot \vec{w}$.

## Math stays out of code

Inside code `$not math$` is literal, and so is a fence:

```text
$$ not math $$
```

<!--pmd
id: "diagrams"
title: "Diagrams"
parent: "content"
tags: ["gallery"]
updated: {"date":"2026-10-04"}
-->
# Diagrams

Thirty-five diagram types from Mermaid, drawn by the reader in the project's colors. They are grouped here by what they describe.

{{pages parent="diagrams" view="cards"}}

```mermaid
flowchart LR
  Text[Text in the page] --> Draw[The reader draws it]
  Draw --> Theme[In the current theme]
```

<!--pmd
id: "diagrams_flow"
title: "Flows and structure"
parent: "diagrams"
updated: {"date":"2026-10-04"}
-->
# Flows and structure

How things connect: steps, roles, messages, classes, states, records, requirements, systems and blocks.

## flowchart

A process, decision tree or dependency path. Label decisions and outcomes; split an unreadable tangle.

```mermaid
flowchart TD
  A[Start] --> B{Choice}
  B -->|yes| C[Do the thing]
  B -->|no| D[Stop]
```

## swimlane-beta

A process divided by responsibility. Keep lanes consistent and label handoffs between teams or systems.

```mermaid
swimlane-beta LR
  subgraph Author
    Draft[Write draft]
    Revise[Revise page]
  end
  subgraph Reviewer
    Check{Ready to publish?}
  end
  subgraph Publisher
    Publish[Publish page]
  end
  Draft -->|Request review| Check
  Check -->|Changes needed| Revise
  Revise --> Check
  Check -->|Approved| Publish
```

## usecase-beta

Actors and the goals a system supports. Show system boundaries and distinguish required included behavior from optional extensions.

```mermaid
usecase-beta
  direction LR
  actor Reader
  actor Author
  systemBoundary Wiki[Knowledge space]
    Browse(Browse pages)
    Search(Search notes)
    Edit(Edit a page)
  end
  Reader --> Browse
  Reader --> Search
  Author --> Edit
```

## sequenceDiagram

Messages between actors over time. Keep participants stable and distinguish alternatives from parallel work.

```mermaid
sequenceDiagram
  participant Reader
  participant PMD as portable.md
  Reader->>PMD: Open page
  PMD-->>Reader: Rendered Markdown
```

## classDiagram

Software types and their relationships. Use only attributes and methods supported by the source.

```mermaid
classDiagram
  class Page {
    +String id
    +String title
    +render()
  }
  Page <|-- Folder
  Page <|-- Glossary
```

## stateDiagram-v2

States and allowed transitions. Show a state machine, not a chronological task list.

```mermaid
stateDiagram-v2
  [*] --> Draft
  Draft --> Review: submit
  Review --> Published: approve
  Review --> Draft: changes
  Published --> [*]
```

## erDiagram

Data entities, keys and cardinality. Do not invent a relationship because two records share a word.

```mermaid
erDiagram
  PAGE ||--o{ TAG : carries
  PAGE {
    string id
    string title
  }
  TAG {
    string name
  }
```

## requirementDiagram

Trace requirements to verification and dependent elements. Preserve IDs and source evidence.

```mermaid
requirementDiagram

  requirement search {
    id: 1
    text: Pages must be findable
    risk: medium
    verifymethod: test
  }

  element index {
    type: index
  }

  index - satisfies -> search
```

## C4Context

People and systems, or containers within a system. Choose the right abstraction level and name boundaries.

```mermaid
C4Context
  title Reader and portable.md
  Person(reader, "Reader", "Reads the wiki")
  System(pmd, "portable.md", "Static wiki")
  System_Ext(host, "Static host", "Serves the files")
  Rel(reader, pmd, "Opens pages")
  Rel(pmd, host, "Fetches Markdown", "HTTPS")
```

## block-beta

A deliberate block arrangement or layered structure. Prefer flowchart when layout is secondary to connections.

```mermaid
block-beta
  columns 3
  reader(("Reader")):3
  space:3
  shell["Shell"] render["Renderer"] store[("Bundle")]

  reader --> shell
  shell --> render
  render --> store
```

## architecture-beta

Services, infrastructure groups and links. Diagram actual components rather than decorative cloud boxes.

```mermaid
architecture-beta
  group site(cloud)[Static site]
  service pages(server)[Pages] in site
  service assets(disk)[Assets] in site
  pages:R -- L:assets
```

## zenuml

A sequence diagram in ZenUML notation. PMD loads its pinned registration; do not relabel arbitrary Java-like code as a diagram.

```mermaid
zenuml
  title Page request
  @Actor Reader
  @Boundary Shell
  Reader->Shell.openPage(id) {
    Renderer.render(page)
  }
```

<!--pmd
id: "diagrams_time"
title: "Time, plans and journeys"
parent: "diagrams"
updated: {"date":"2026-10-04"}
-->
# Time, plans and journeys

How things unfold: schedules, histories, boards and the order of events.

## journey

A person’s experience across stages and actors. Scores must be supplied or explicitly labeled illustrative; this is distinct from a PMD reading journey.

```mermaid
journey
  title Reading a page
  section Arrive
    Open link: 5: Reader
    Skim headings: 3: Reader
  section Read
    Follow journey: 4: Reader
```

## gantt

A schedule with actual dates/durations/dependencies. Proposed plans must be labeled; do not convert update dates into commitments.

```mermaid
gantt
  title Release plan
  dateFormat YYYY-MM-DD
  section Writing
  Draft :a1, 2026-08-01, 7d
  Review :after a1, 3d
```

## timeline

Named historical periods/events. Keep dates factual and distinguish this authored diagram from a page-update timeline.

```mermaid
timeline
  title Bundle history
  2026-07 : First draft
  2026-08 : Review : Published
```

## gitGraph

Branch/merge history or a proposed workflow. A diagram does not create Git commits.

```mermaid
gitGraph
  commit id: "draft"
  branch review
  commit id: "edits"
  checkout main
  merge review
  commit id: "publish"
```

## kanban

An authored work-board snapshot. It is not a live task database; changes require source edits.

```mermaid
kanban
  Todo
    [Write intro]
  Doing
    [Review diagrams]
  Done
    [Ship bundle]
```

## eventmodeling

Commands, events and read models across a process. Keep order and system ownership explicit.

```mermaid
eventmodeling

tf 01 ui SearchUI
tf 02 cmd OpenPage
tf 03 evt PageOpened
tf 04 rmo JourneyReader ->> 03
```

<!--pmd
id: "diagrams_data"
title: "Data and charts"
parent: "diagrams"
updated: {"date":"2026-10-04"}
-->
# Data and charts

How much and how many: shares, positions, flows, series, comparisons and overlaps.

## pie

A small number of nonnegative parts of one whole. Use a table/bar chart when precise comparison matters.

```mermaid
pie title Page kinds
  "Articles" : 42
  "Folders" : 9
  "Glossary" : 3
```

## quadrantChart

Items positioned on two meaningful dimensions. Explain axes and the basis for placements.

```mermaid
quadrantChart
  title Effort and value
  x-axis Low effort --> High effort
  y-axis Low value --> High value
  Rewrite intro: [0.3, 0.8]
  Fix typos: [0.2, 0.3]
  New diagrams: [0.7, 0.7]
```

## sankey-beta

Quantities flowing between stages. Verify units and conservation assumptions; not a generic dependency graph.

```mermaid
sankey-beta

Search,Article,40
Search,Glossary,10
Article,Journey,25
```

## xychart-beta

Numeric comparisons or trends with labeled axes/units. Preserve measured data and avoid fabricated points.

```mermaid
xychart-beta
  title "Pages per month"
  x-axis [jan, feb, mar, apr]
  y-axis "Pages" 0 --> 60
  bar [12, 24, 38, 55]
  line [12, 24, 38, 55]
```

## radar-beta

Several comparable metrics on the same scale. Explain normalization; a table is clearer for exact values.

```mermaid
radar-beta
  title Page quality
  axis clarity["Clarity"], depth["Depth"], links["Links"], media["Media"]
  curve now["Now"]{3, 4, 2, 5}
```

## treemap-beta

Nested quantitative composition. Use meaningful nonnegative sizes and a stable hierarchy.

```mermaid
treemap-beta
"Bundle"
  "Articles": 42
  "Folders": 9
  "Glossary": 3
```

## packet

Bit fields in a packet/header. Validate offsets, widths and total size against the real format.

```mermaid
packet
  title Page record
  0-15: "Page id"
  16-31: "Flags"
  32-63: "Updated"
  64-127: "Title"
```

## venn-beta

Set membership and overlap. Do not imply measured overlap sizes without supporting data.

```mermaid
venn-beta
  title "Page kinds"
  set Tagged
  set Journey
  union Tagged,Journey["Both"]
```

<!--pmd
id: "diagrams_maps"
title: "Maps and strategy"
parent: "diagrams"
updated: {"date":"2026-10-04"}
-->
# Maps and strategy

How ideas are arranged: hierarchies, causes, landscapes and grammars.

## mindmap

A concept hierarchy for exploration. Use page hierarchy or a list for straightforward navigation.

```mermaid
mindmap
  root((portable.md))
    Pages
      Tags
      Journeys
    Rendering
      Markdown
      Diagrams
```

## ishikawa-beta

Candidate causes grouped around a problem. Label hypotheses rather than presenting them as verified causes.

```mermaid
ishikawa-beta
  Page went stale
    People
      No owner
    Process
      No review date
```

## wardley-beta

A strategy map of user needs, dependencies and evolution. Explain positioning assumptions.

```mermaid
wardley-beta
  title Publishing chain
  anchor Reader [0.9, 0.7]
  component Page [0.75, 0.6]
  component Bundle [0.6, 0.4]
  Reader -> Page
  Page -> Bundle
```

## cynefin-beta

Situations classified by decision context. Explain the classification rather than implying scientific measurement.

```mermaid
cynefin-beta
  clear "Fix a typo"
  complicated "Restructure journeys"
  complex "Rewrite the manual"
  chaotic "Recover a lost bundle"
```

## treeView-beta

A file or structural tree. For a navigable knowledge space, actual PMD pages still carry the content.

```mermaid
treeView-beta
    pmd-project/
        pmd.json
        portable.md
        style.css
        assets/
            example-image.png
```

## railroad-abnf-beta

A grammar supplied in ABNF. Verify alternatives and repetitions against the real grammar.

```mermaid
railroad-abnf-beta
    title Page route

    route = "#" page-id *( "#" page-id ) ;
    page-id = 1*( ALPHA / DIGIT / "_" ) ;
```

## railroad-ebnf-beta

A grammar supplied in EBNF. Keep terminal/nonterminal distinctions explicit.

```mermaid
railroad-ebnf-beta
    title Query option

    query = "{{pages" option* "}}" ;
    option = name "=" value ;
    name = letter+ ;
    letter = "a" | "b" | "c" ;
```

## railroad-beta

A railroad diagram written as Mermaid’s intermediate representation. Use when that source form is supplied.

```mermaid
railroad-beta
    title Page route

    route = sequence(terminal("#"), nonterminal("id"), zeroOrMore(sequence(terminal("#"), nonterminal("id")))) ;
    id = oneOrMore(nonterminal("letter")) ;
    letter = choice(terminal("a"), terminal("b")) ;
```

## railroad-peg-beta

A parsing-expression grammar. Ordered alternatives are not interchangeable with ABNF/EBNF choices.

```mermaid
railroad-peg-beta
    title Tag filter

    Filter <- Tag ("," Tag)* ;
    Tag <- Letter+ ;
    Letter <- "a" / "b" / "c" ;
```

<!--pmd
id: "media"
title: "Media"
parent: "content"
tags: ["gallery"]
updated: {"date":"2026-12-29"}
-->
# Media

Images, video, audio and documents share one Markdown shape: an image-style link to a file. The reader chooses the player or viewer from the file type.

| File | Becomes |
| --- | --- |
| `.png` `.jpg` `.svg` `.webp` `.avif` `.gif` `.apng` | An image with a lightbox |
| `.mp4` `.webm` | A video player, or a silent loop |
| `.mp3` `.wav` `.opus` `.flac` | An audio player |
| `.pdf` | A page-by-page PDF viewer |
| `.csv` `.tsv` | A searchable table viewer |
| `.md` | The rendered Markdown file |
| `.ipynb` | A Jupyter notebook, with its saved results |
| `.txt` `.json` `.yaml` `.log` | A plain text viewer |
| `.geojson` `.gpx` `.kml` | A map |
| `.glb` | A 3D model to turn |
| `.excalidraw` | A drawing |
| Anything else | A download link |

{{pages parent="media" view="cards"}}

<!--pmd
id: "images"
title: "Images and emoji"
parent: "media"
updated: {"date":"2026-12-29"}
-->
# Images and emoji

Raster and vector images, a chosen width, and emoji of both kinds.

## An image and its lightbox

:::figure A pocket field guide cover, with a caption and a name to link to {#cover}
![A pocket field guide cover](assets/sample-image.png)
:::

Click an image to open it in the lightbox. Zoom with the buttons, the mouse wheel or a two-finger pinch, and drag to move.

## Four formats, four hours

::::columns 4
![Dawn, as a JPEG](assets/ridge-dawn.jpg)
::::column
![Noon, as an AVIF](assets/ridge-noon.avif)
::::column
![Dusk, as a WebP](assets/ridge-600.webp)
::::column
![Night, as a WebP](assets/ridge-night.webp)
::::

The ridge is computed, not photographed.

## Moving images

::::columns 2
![A day over the ridge, as a GIF](assets/day.gif)
::::column
![The phases of the Moon, as an animated PNG with soft edges](assets/moon.apng)
::::

## A size for each screen

`srcset` lets the browser choose between a small file and a large one.

<img src="assets/ridge.webp" srcset="assets/ridge-600.webp 600w, assets/ridge.webp 1200w" sizes="(max-width: 700px) 100vw, 700px" alt="The ridge at dusk, mirrored in a lake" width="1200" height="675">

## A picture for the light, a picture for the dark

`<picture>` chooses by the theme of the device, whatever the reader's own.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/ridge-night.webp"><img src="assets/ridge-noon.avif" alt="The ridge, by day or by night" style="width:20rem"></picture>

## A chosen width

<img src="assets/sample-image.png" alt="The same cover at a smaller size" width="240">

Obsidian's form does the same, with one size, two, or a description: `![[sample-image.png|160]]`.

![[sample-image.png|160]] ![[ridge-dawn.jpg|300x169]] ![[ridge-night.webp|The ridge by night]]

## A vector image

![An accent palette drawn as an SVG](assets/palette.svg)

## Images side by side

::::columns 2
![The cover again](assets/sample-image.png)
::::column
![The palette again](assets/palette.svg)
::::

## Emoji

Built-in artwork :joy: :book: :sparkles: and the project's own :demo: come from the same shortcode syntax. Page titles take them too: look at the sidebar, the breadcrumb and the cards on the home page.

<!--pmd
id: "video_audio"
title: "Video and audio"
parent: "media"
updated: {"date":"2026-12-29"}
-->
# Video and audio

Players for local files, with captions and a silent loop.

## A video player

![A five-second playback sample](assets/clip.webm)

## A poster and a chosen width

A still picture waits until someone presses play. This one is an MP4.

<video class="pmd-media pmd-video" controls preload="none" width="480" height="270" poster="assets/day-poster.webp" aria-label="A day over the ridge, in six seconds"><source src="assets/day.mp4" type="video/mp4"></video>

## With captions

<video class="pmd-media pmd-video" controls preload="metadata" width="640"><source src="assets/clip.webm" type="video/webm"><track kind="captions" src="assets/clip.vtt" srclang="en" label="English" default></video>

## A silent loop

![A day over the ridge, looping](assets/day.mp4 "GIF mode")

Click the loop to open it in the lightbox.

## Audio

![Three ascending tones](assets/tones.wav)

Three short ascending tones, C–E–G, over three seconds. No speech.

The same tones in three smaller formats:

::::columns 3
**MP3**

![The tones as MP3](assets/tones.mp3)
::::column
**Opus**

![The tones as Opus](assets/tones.opus)
::::column
**FLAC**

![The tones as FLAC](assets/tones.flac)
::::

<!--pmd
id: "documents"
title: "Documents and data"
parent: "media"
updated: {"date":"2026-12-29"}
-->
# Documents and data

PDF, tables, Markdown and text files, a notebook and maps, each shown in place. [3D models](#/models) and [drawings](#/drawings) have pages of their own.

## A PDF

Five pages to turn, with the arrows or the keyboard.

![A day on the ridge, a leaflet](assets/leaflet.pdf)

Obsidian's form works for any file, `![[guide.pdf]]`:

![[guide.pdf]]

## A CSV table

![Reader surfaces, as CSV](assets/surfaces.csv)

## A long table

610 rows, to search and scroll.

![Hours of daylight in five places through 2026](assets/daylight.csv)

## The same data as TSV

![Reader surfaces, as TSV](assets/surfaces.tsv)

## The same data with semicolons

![Reader surfaces, semicolon separated](assets/surfaces-semicolon.csv "separator ;")

## A Markdown file

![An attached note](assets/note.md)

## The same file as raw text

![The note as raw text](assets/note.md "text")

## Plain text and JSON

![A plain text readme](assets/readme.txt)

![A sample project config](assets/settings.json)

![The hut, as YAML](assets/hut.yaml)

![A climb, as a log](assets/summit.log)

## A Jupyter notebook

Its text, code and saved results, a figure included. Nothing runs; to run Python, see [Code that runs](#/running).

![A year of rain](assets/rain.ipynb)

## Maps

A map file draws as it is: GeoJSON, GPX and KML alike. The [Maps](#/maps) page styles them, puts several on one map, turns one into a globe and raises another in 3D.

![A walk by the lake](assets/lake-walk.geojson)

![The ridge path, from GPX](assets/ridge-hike.gpx)

![Saturday market, from KML](assets/market.kml)

## Downloads

[Download the PDF](assets/guide.pdf "download") · [Download the CSV](assets/surfaces.csv "download")

Image syntax with the title `"download"` gives the same kind of link: ![Download the readme](assets/readme.txt "download")

A type the reader does not show is a download by itself: ![The packing list, for a word processor](assets/packing-list.docx)

<!--pmd
id: "models"
title: "3D models"
parent: "media"
updated: {"date":"2026-12-29"}
-->
# 3D models

Binary glTF files to turn, zoom and play.

## A model that moves

An orrery: the planets carry textures, and the model its own animation. Press play in its corner; drag to look around.

:::figure An orrery of a sun, two planets and a moon, not to scale {#orrery}
![An orrery](assets/orrery.glb)
:::

## Turning by itself

`"autorotate"` turns the camera around a model that has no animation.

![A cube, turning](assets/cube.glb "autorotate")

<!--pmd
id: "drawings"
title: "Drawings"
parent: "media"
updated: {"date":"2026-12-29"}
-->
# Drawings

Excalidraw files, drawn in the colors of the theme.

## Shapes, a picture and links

A frame, hatched fills, bent and dashed arrows, freehand rain, a picture kept in the file, and two shapes that are links. The words are found by the search.

:::figure The water cycle {#water-cycle}
![The water cycle, drawn by hand](assets/water-cycle.excalidraw)
:::

## A small one

![A hand-drawn sketch](assets/sketch.excalidraw)

<!--pmd
id: "maps"
title: "Maps"
parent: "media"
updated: {"date":"2026-12-13"}
-->
# Maps

A map is a data file drawn on the page. One file is an image-style link, `![A walk](assets/lake-walk.geojson)`. A `map` block holds JSON for the rest: several layers, colors, symbols, labels, popups, a view, a globe or 3D. GeoJSON, GPX, KML and CSV points all work, in longitude and latitude or in Web Mercator.

Point at a shape for its name and click it for its details. In the page, the wheel scrolls on: hold <kbd>Ctrl</kbd> to zoom, or use two fingers on a phone. The legend switches layers on and off, and the corner button saves the view as a picture.

> [!NOTE]
> Background maps come from OpenFreeMap, another site, so a project shows them only once **Background maps** is on in Reader options (`baseMaps`). This demo turns it on. Without them a map draws its data over the faint outlines of countries, or on a plain grid, as the made-up town below does by choice.

## A symbol for each kind

The market stalls come from a KML file. Each kind of stall gets its emoji, and the legend lists them. The stall names are labels, and a click shows the opening time. A `view` opens the map on the square rather than on all the data.

```map
{
  "title": "Saturday market",
  "base": "none",
  "view": { "center": [6.12647, 45.89862], "zoom": 18.9 },
  "layers": [
    {
      "file": "assets/old-town.geojson",
      "name": "Blocks",
      "color": "#8d99ae",
      "opacity": 0.25
    },
    {
      "file": "assets/market.kml",
      "name": "Stalls",
      "icon": { "by": "stall", "bakery": ":bread:", "cheese": ":cheese_wedge:", "fruit": ":apple:", "coffee": ":coffee:", "flowers": ":tulip:" },
      "size": 30,
      "label": "{name}",
      "popup": "**{name}**  \nOpens at {opens}"
    }
  ]
}
```

## Classes of a number

A number that describes each shape on its own, such as the height of a building, falls into five classes from pale to full, each holding about as many shapes. The legend gives each class its range. Lightness says "more" or "less", never "how many": a total is a size, as on the globe below.

```map
{
  "title": "Old town by height",
  "base": "none",
  "layers": [
    {
      "file": "assets/old-town.geojson",
      "name": "Height, in meters",
      "color": { "by": "height", "color": "#7F77DD" },
      "opacity": 0.85,
      "popup": "**{name}**  \n{floors} floors, {height} m"
    }
  ]
}
```

## Sizes of a number, on a globe

A quantity, such as how many people live in a city, is drawn as a size: each circle's area follows the number, so a city twice as big covers twice the ground. Here the capitals' populations, one color per continent, on a globe: drag to turn it. The legend gives three reference circles; small circles are drawn over large ones. A popup can hold a link built from a field, here the city's encyclopedia page.

```map
{
  "title": "Capitals by population",
  "projection": "globe",
  "layers": [
    {
      "file": "assets/capitals.csv",
      "name": "Population, in millions",
      "color": { "by": "continent" },
      "size": { "by": "population_m", "max": 44 },
      "label": "{name}",
      "popup": "**{name}**, {country}  \n*{continent}*, about {population_m} million people  \n[Read about {name}](https://en.wikipedia.org/wiki/{page})"
    }
  ]
}
```

## Layers, a fixed view and 3D

Three files on one map of a made-up town: blocks colored by use and raised by their height, a dashed bus line stored in Web Mercator, and the market, hidden until its switch in the legend is on. The map opens turned and tilted. The cube button tilts it flat and back, and a right drag turns it.

```map
{
  "title": "A made-up old town",
  "base": "none",
  "view": { "center": [6.1266, 45.8987], "zoom": 16, "bearing": -24, "pitch": 50 },
  "tilt": true,
  "attribution": "Town data: made up for this demo",
  "layers": [
    {
      "file": "assets/old-town.geojson",
      "name": "Blocks",
      "color": { "by": "use", "homes": "#d4a373", "shops": "#e76f51", "offices": "#457b9d", "school": "#2a9d8f", "square": "#8ab17d" },
      "extrude": "height",
      "opacity": 0.9,
      "label": "{name}",
      "popup": "**{name}**  \n{use}, {floors} floors"
    },
    {
      "file": "assets/bus-line.geojson",
      "name": "Bus line 2",
      "color": "#ffb703",
      "width": 5,
      "dash": true,
      "size": 12,
      "label": "{name}"
    },
    {
      "file": "assets/market.kml",
      "name": "Market",
      "icon": { "by": "stall", "bakery": ":bread:", "cheese": ":cheese_wedge:", "fruit": ":apple:", "coffee": ":coffee:", "flowers": ":tulip:" },
      "hidden": true
    }
  ]
}
```

## Terrain

A GPX hike on the mountain it climbs. The terrain comes from elevation tiles named by the map (`terrain`), and the background is OpenFreeMap's Liberty style, named by its web address. Both are drawn only with background maps on.

```map
{
  "title": "Up the ridge",
  "base": "https://tiles.openfreemap.org/styles/liberty",
  "terrain": "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png",
  "tilt": true,
  "view": { "center": [6.2655, 45.8262], "zoom": 13.4, "bearing": 35, "pitch": 62 },
  "attribution": "Elevation: Mapzen Terrain Tiles",
  "layers": [
    {
      "file": "assets/ridge-hike.gpx",
      "name": "Ridge path",
      "color": "#d00000",
      "width": 4,
      "label": "{name}",
      "popup": "**{name}**  \n{desc}  \n{ele} m"
    }
  ]
}
```

## A satellite background, no legend

A background can also be a tile address with `{z}`, `{x}` and `{y}`, here EOX's cloudless Sentinel-2 imagery, credited in the corner as its license asks. With `"legend": false` the map shows no legend.

```map
{
  "title": "The ridge from space",
  "view": { "center": [6.2648, 45.8262], "zoom": 13.8 },
  "base": "https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg",
  "attribution": "Sentinel-2 cloudless by EOX IT Services GmbH (contains modified Copernicus Sentinel data 2016)",
  "legend": false,
  "layers": [
    {
      "file": "assets/ridge-hike.gpx",
      "color": "#ffd60a",
      "width": 3,
      "label": "{name}"
    }
  ]
}
```

<!--pmd
id: "maps_more"
title: "Map backgrounds"
parent: "media"
updated: {"date":"2026-12-29"}
-->
# Map backgrounds

The same walk by a lake on three backgrounds.

## Following the theme

`"base": "auto"` is light or dark with the reader. Each area takes its color from its kind, under one `outline`, and the path is dashed.

```map
{
  "title": "By the lake, in the reader's theme",
  "base": "auto",
  "layers": [
    {
      "file": "assets/lake-walk.geojson",
      "name": "By the lake",
      "color": { "by": "kind", "park": "#8ab17d", "garden": "#e9c46a", "forest": "#2a9d8f", "path": "#e8833a" },
      "icon": { "by": "kind", "stop": ":round_pushpin:" },
      "outline": "#264653",
      "opacity": 0.45,
      "width": 3,
      "dash": true,
      "label": "{name}",
      "popup": "**{name}**  \n{note}"
    }
  ]
}
```

## Always light, always dark

::::columns 2
```map
{
  "title": "Always light",
  "base": "light",
  "legend": false,
  "layers": [{ "file": "assets/lake-walk.geojson", "color": "#c46d2f" }]
}
```
::::column
```map
{
  "title": "Always dark",
  "base": "dark",
  "legend": false,
  "layers": [{ "file": "assets/lake-walk.geojson", "color": "#f4a766" }]
}
```
::::

<!--pmd
id: "charts"
title: "Charts"
parent: "media"
updated: {"date":"2026-12-13"}
-->
# Charts

A chart draws data on the page. A `chart` block holds JSON: where the data is, the kind of mark, and which column goes where. The data can be a CSV, TSV, JSON, GeoJSON or GPX file of the project, a captioned table on the same page, or rows written in the block. Point at a mark for its values. The bar above each chart shows its data as a table and saves it as a picture or a file.

## Bars side by side

Twelve months of rain at two weather stations, from one CSV file. `color` puts the stations side by side, in the palette that maps use too.

```chart
{
  "title": "Rain by month",
  "data": "assets/weather.csv",
  "mark": "bar",
  "x": "month",
  "y": { "field": "rain_mm", "label": "Rain (mm)" },
  "color": "station"
}
```

## Lines with a reference

The same file as lines. A rule marks a threshold, dashed and named in the text's color.

```chart
{
  "title": "Mean temperature",
  "data": "assets/weather.csv",
  "mark": "line",
  "x": "month",
  "y": { "field": "temp_c", "label": "Temperature (°C)" },
  "color": "station",
  "rules": [{ "y": 10, "label": "10 °C" }]
}
```

## A profile from a GPS track

A GPX file gives each track point with the distance walked and its elevation: the ridge hike of the [Maps](#/maps) page, as a profile.

```chart
{
  "title": "Ridge hike profile",
  "data": "assets/ridge-hike.gpx",
  "mark": "area",
  "x": { "field": "km", "label": "Distance (km)" },
  "y": { "field": "elevation", "label": "Elevation (m)", "zero": false }
}
```

## Counts and groups

With `"y": "count"`, bars count rows. Here the capitals of the CSV the maps use, one bar per continent, longest first.

```chart
{
  "title": "Capitals per continent",
  "data": "assets/capitals.csv",
  "mark": "bar",
  "x": "continent",
  "y": "count",
  "sort": "descending"
}
```

Each dot is one capital, spread so none hides another.

```chart
{
  "title": "Population of each capital",
  "data": "assets/capitals.csv",
  "mark": "strip",
  "x": { "field": "population_m", "label": "Population (millions)" },
  "y": "continent"
}
```

## JSON with a path

`rows` names where the list is inside a JSON file. Numbers given as `x` lay the bars down, so long names read across.

```chart
{
  "title": "Who uses what",
  "data": "assets/survey.json",
  "rows": "results.answers",
  "mark": "bar",
  "x": { "field": "people", "label": "People" },
  "y": "feature",
  "color": "use",
  "stack": true
}
```

## A table of the page

A chart can draw a captioned table of its page: `"data": "#visitors"`. The table stays readable as it is.

:::table Visitors by season {#visitors}
| Season | Hut | Lake |
| --- | --- | --- |
| Winter | 120 | 340 |
| Spring | 410 | 520 |
| Summer | 980 | 1 210 |
| Autumn | 360 | 450 |
:::

```chart
{
  "title": "Hut visitors",
  "data": "#visitors",
  "mark": "waffle",
  "x": "Season",
  "y": "Hut"
}
```

## Cells and time

A heatmap colors each cell from pale to full, here the rain by month at each station.

```chart
{
  "title": "Rain, month by month",
  "data": "assets/weather.csv",
  "mark": "heatmap",
  "x": "month",
  "y": "station",
  "color": { "field": "rain_mm", "label": "Rain (mm)" },
  "height": 160
}
```

A timeline places spans between two dates. These rows are written in the block itself.

```chart
{
  "title": "Building the hut",
  "mark": "timeline",
  "x": "start",
  "x2": "end",
  "y": "step",
  "color": "team",
  "rows": [
    { "step": "Survey", "start": "2026-03-02", "end": "2026-03-20", "team": "Design" },
    { "step": "Plans", "start": "2026-03-16", "end": "2026-04-24", "team": "Design" },
    { "step": "Foundations", "start": "2026-05-04", "end": "2026-06-05", "team": "Build" },
    { "step": "Frame and roof", "start": "2026-06-01", "end": "2026-08-14", "team": "Build" },
    { "step": "Opening", "start": "2026-09-01", "end": "2026-09-04", "team": "Hosts" }
  ]
}
```

A histogram counts the values that fall in each range.

```chart
{
  "title": "Capitals by population",
  "data": "assets/capitals.csv",
  "mark": "histogram",
  "x": { "field": "population_m", "label": "Population (millions)" },
  "bins": 12
}
```

<!--pmd
id: "charts_more"
title: "More charts"
parent: "media"
updated: {"date":"2026-12-29"}
-->
# More charts

The settings the [first page of charts](#/charts) leaves out: sizes, scales, small multiples, groups and colors of your own.

## Two measures, a size and a log scale

On two logarithmic axes the planets fall on one line, which is Kepler's third law. The area of a dot follows the planet's radius.

```chart
{
  "title": "Distance and year of each planet",
  "data": "assets/planets.csv",
  "mark": "dot",
  "x": { "field": "distance_au", "label": "Distance from the Sun (au)", "log": true },
  "y": { "field": "year_days", "label": "Year (days)", "log": true },
  "size": { "field": "radius_km", "label": "Radius (km)" },
  "color": { "field": "kind", "label": "Kind" },
  "height": 380
}
```

## Small multiples

`facet` draws one chart per place, on the same scale, each as tall as `height` says. Tromsø has a summer without night and a winter without day.

```chart
{
  "title": "Hours of daylight through 2026",
  "data": "assets/daylight.csv",
  "mark": "area",
  "x": "date",
  "y": { "field": "daylight_h", "label": "Daylight (h)" },
  "facet": "place",
  "color": "place",
  "legend": false,
  "height": 120
}
```

## Dates on an axis

```chart
{
  "title": "Daylight, place by place",
  "data": "assets/daylight.csv",
  "mark": "line",
  "x": { "field": "date", "type": "date" },
  "y": { "field": "daylight_h", "label": "Daylight (h)" },
  "color": "place",
  "rules": [{ "x": "2026-03-20", "label": "Equinox" }, { "x": "2026-06-21", "label": "June solstice" }, { "x": "2026-09-23", "label": "Equinox" }]
}
```

## Groups

`group` turns many rows into one bar: the mean, the median, the least, the most or the sum. The shapes of a GeoJSON file are rows too, here the buildings of the [old town](#/maps).

::::columns 2
```chart
{
  "title": "Mean rain",
  "data": "assets/weather.csv",
  "x": "station",
  "y": { "field": "rain_mm", "label": "Rain (mm)" },
  "group": "mean"
}
```
::::column
```chart
{
  "title": "Median height",
  "data": "assets/old-town.geojson",
  "x": "use",
  "y": { "field": "height", "label": "Height (m)" },
  "group": "median",
  "sort": "ascending"
}
```
::::

```chart
{
  "title": "Shortest day of each place",
  "data": "assets/daylight.csv",
  "mark": "bar",
  "x": "place",
  "y": { "field": "daylight_h", "label": "Daylight (h)" },
  "group": "min",
  "horizontal": true,
  "sort": "descending"
}
```

```chart
{
  "title": "Longest day of each place",
  "data": "assets/daylight.csv",
  "mark": "bar",
  "x": "place",
  "y": { "field": "daylight_h", "label": "Daylight (h)" },
  "group": "max",
  "horizontal": true,
  "sort": "descending"
}
```

## Colors of your own, stacked

`colors` gives each value its color, and `stack` piles the parts of a whole. `"type": "text"` reads the year as a name.

```chart
{
  "title": "Nights at the hut",
  "mark": "bar",
  "x": { "field": "year", "type": "text" },
  "y": "nights",
  "color": "guests",
  "stack": true,
  "group": "sum",
  "colors": { "Hikers": "#E8833A", "Schools": "#6B8FB3", "Climbers": "#8AB17D" },
  "rows": [
    { "year": 2024, "guests": "Hikers", "nights": 610 },
    { "year": 2024, "guests": "Schools", "nights": 180 },
    { "year": 2024, "guests": "Climbers", "nights": 95 },
    { "year": 2025, "guests": "Hikers", "nights": 720 },
    { "year": 2025, "guests": "Schools", "nights": 240 },
    { "year": 2025, "guests": "Climbers", "nights": 130 },
    { "year": 2026, "guests": "Hikers", "nights": 840 },
    { "year": 2026, "guests": "Schools", "nights": 210 },
    { "year": 2026, "guests": "Climbers", "nights": 160 }
  ]
}
```

<!--pmd
id: "seamless"
title: "Seamless viewers"
parent: "media"
updated: {"date":"2026-12-29"}
-->
# Seamless viewers

Five viewers with no frame around them, set in the text like a figure. Their buttons show when you point at one.

## A model

![An orrery on the page](assets/orrery.glb "seamless autorotate")

## A drawing

![The water cycle on the page](assets/water-cycle.excalidraw "seamless")

## A chart

```chart
{
  "data": "assets/weather.csv",
  "mark": "area",
  "x": "month",
  "y": { "field": "rain_mm", "label": "Rain (mm)" },
  "color": "station",
  "seamless": true
}
```

## A map

```map
{
  "projection": "globe",
  "legend": false,
  "seamless": true,
  "layers": [
    { "file": "assets/capitals.csv", "size": { "by": "population_m", "max": 36 }, "color": "#e8833a", "label": "{name}" }
  ]
}
```

A map file says it in its title: `![A walk](assets/lake-walk.geojson "seamless")`.

## A Canvas

```canvas
{
  "seamless": true,
  "nodes": [
    { "id": "s-idea", "type": "text", "text": "**An idea**", "x": 0, "y": 40, "width": 180, "height": 70, "color": "2" },
    { "id": "s-draft", "type": "text", "text": "**A draft**", "x": 270, "y": 40, "width": 180, "height": 70, "color": "3" },
    { "id": "s-page", "type": "text", "text": "**A page**", "x": 540, "y": 40, "width": 180, "height": 70, "color": "4" }
  ],
  "edges": [
    { "id": "s-1", "fromNode": "s-idea", "toNode": "s-draft", "fromSide": "right", "toSide": "left" },
    { "id": "s-2", "fromNode": "s-draft", "toNode": "s-page", "fromSide": "right", "toSide": "left" },
    { "id": "s-3", "fromNode": "s-page", "toNode": "s-idea", "fromSide": "top", "toSide": "top", "label": "and again" }
  ]
}
```

<!--pmd
id: "queries"
title: "Page queries"
parent: "content"
tags: ["gallery","interactive"]
updated: {"date":"2026-10-03"}
-->
# Page queries

A page query selects real pages by their metadata and draws the result. Every view below is one line of source and updates when the pages change.

## List

{{pages tag="gallery" limit="5" view="list"}}

## Cards

{{pages tag="gallery" limit="6" view="cards"}}

## Table

{{pages tag="gallery" sort="title" limit="6" view="table"}}

## Timeline

{{pages tag="gallery" sort="updated" limit="6" view="timeline"}}

## Graph

{{pages tag="gallery" view="graph"}}

## Other filters

The children of one page:

{{pages parent="diagrams" sort="title" view="list"}}

The steps of a journey:

{{pages journey="look-and-feel-tour" view="list"}}

Pages that mention a word, without this one:

{{pages text="lightbox" current="false" limit="4" view="list"}}

An empty result with a message of your own:

{{pages tag="no-such-tag" empty="No page has that tag."}}

<!--pmd
id: "canvas"
title: "Canvas"
parent: "content"
tags: ["gallery","interactive"]
updated: {"date":"2026-12-29"}
-->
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

<!--pmd
id: "notes"
title: "Footnotes, citations and glossary terms"
parent: "content"
tags: ["gallery"]
updated: {"date":"2026-12-29"}
-->
# Footnotes, citations and glossary terms

Three kinds of note, each revealed in place: hover or focus them.

## A page-local footnote

The reader keeps small asides beside the sentence that needs them.[^notes-aside]

[^notes-aside]: This footnote belongs only to this page and appears in a popover.

A short note can also be written where it belongs, as Obsidian does.^[An inline footnote: numbered and shown like the others.]

## A citation

Good graphics respect their readers' attention.[@tufte-2001] Typography asks for the same discipline.[@bringhurst-2004] Two authors are joined by an ampersand,[@kernighan-ritchie-1988] and three or more become "et al."[@abelson-1996]

The sources are entries on the [References page](#/demo_references), and the pocket guide is cited the same way, under a label of its own.[@demo-guide] This project cites by author and year; one line at the top of that page switches every label to a number, and an entry can carry any label it likes.

One sentence can call on two sources,[@tufte-2001][@bringhurst-2004] and a footnote can cite one.[^notes-source] The entry on the References page then links back to each place that cites it.

[^notes-source]: Both notes and sources can stand together, as here.[@kernighan-ritchie-1988]

## Glossary terms

Terms defined on the glossary page show their definition on hover. This paragraph uses a **bundle**, a **simple folder**, a **journey**, a **page query** and a **transclusion**, and it mentions the **table of contents** and the **page graph**.

<!--pmd
id: "transclusion"
title: "Transclusion"
parent: "content"
tags: ["gallery"]
updated: {"date":"2026-12-29"}
-->
# Transclusion

Write once, include elsewhere. The block below lives on another page and is shown here with its source named.

![[transclusion_source#A reusable block]]

A whole page can be included too, named by its ID or by its title. This one includes another in its turn:

![[A reusable source]]

<!--pmd
id: "transclusion_source"
title: "A reusable source"
description: "A block and a section written once, which the Transclusion page includes from here."
parent: "transclusion"
updated: {"date":"2026-12-29"}
showUpdated: false
-->
# One maintained source

## A reusable block

:::info
Keep the original observation, label your interpretation, and link the evidence.
:::

## A section not included by name

The page that includes only the block above leaves this sentence behind.

## A section that includes another

![[page_options#A header, as source]]

<!--pmd
id: "presentation"
title: "Presentation"
parent: "content"
tags: ["gallery","interactive"]
updated: {"date":"2026-12-29"}
presentation: "h2"
-->
# Presentation

The reader turns the sections of a page into slides. Press **Present**, then use the arrow keys, Page Up and Page Down, or the slide controls. <kbd>Esc</kbd> returns to the article, and so does the browser's Back button, which is handy on a phone. The address names the slide, so a link to it opens the presentation there. [Slides between rules](#/slides_rules) splits its page another way.

## 01 · One idea per slide

**A slide is a section.** Everything a page can hold fits on one: text, columns, media, diagrams and tables.

- [?] Try the arrow keys
- [?] Try fullscreen

## 02 · Side by side

::::columns 2
### Write
Ordinary Markdown, as in any page.
::::column
### Present
The same page, one section at a time.
::::

## 03 · A diagram

```mermaid
flowchart LR
  Page[A page] --> Sections[Sections] --> Slides[Slides]
```

## 04 · A table

| Split at | Slides are |
| --- | --- |
| `h1` | Top-level sections |
| `h2` | This page's choice |
| `h3` | The finest split |
| `---` | Everything between rules |

<!--pmd
id: "slides_rules"
title: "Slides between rules"
parent: "presentation"
updated: {"date":"2026-12-29"}
presentation: "---"
-->
# Slides between rules

Here a horizontal rule starts a slide, so a slide needs no heading.

---

![A ridge at dusk, mirrored in a lake](assets/ridge.webp)

---

> A slide can be one sentence.

---

::::columns 2
$$
T^2 \propto a^3
$$
::::column
A formula on one side, its meaning on the other: the square of a planet's year grows as the cube of its distance.
::::

---

```chart
{
  "data": "assets/weather.csv",
  "mark": "line",
  "x": "month",
  "y": { "field": "temp_c", "label": "Temperature (°C)" },
  "color": "station",
  "height": 320
}
```

<!--pmd
id: "html"
title: "HTML and embedded pages"
parent: "content"
tags: ["gallery","interactive"]
updated: {"date":"2026-12-29"}
-->
# HTML and embedded pages

Plain HTML is kept exactly as written. It is trusted content, so write only what you have reviewed.

## Styled with the reader's own variables

<div style="padding:1rem;border:1px solid var(--color-main-25percent-contrast);border-radius:var(--r-md);background:var(--color-accent-25percent)">A block colored with the reader's accent ramp, so it follows the theme.</div>

## Semantic elements

<figure>
<img src="assets/sample-image.png" alt="The pocket guide cover" width="160">
<figcaption>A figure with a caption.</figcaption>
</figure>

<dl>
<dt>Term</dt>
<dd>A definition list, in plain HTML.</dd>
<dt><abbr title="portable.md">pmd</abbr></dt>
<dd>An abbreviation with its expansion on hover.</dd>
</dl>

## Small elements

A drawing written in the page, <svg viewBox="0 0 24 24" width="24" height="24" role="img" aria-label="A star" style="vertical-align:middle"><path fill="var(--color-accent)" d="m12 2 3 7 7 .6-5.300 4.700 1.700 7.200L12 17.500 5.600 21.500l1.700-7.200L2 9.600 9 9z"/></svg>, a ruby gloss, <ruby>山<rt>yama</rt></ruby>, an <ins>insertion</ins> and a <del>deletion</del>, a <small>small print</small>, a quotation, <q>like this</q>, a time, <time datetime="2026-12-29">29 December 2026</time>, a measure, <meter min="0" max="10" value="7">7 of 10</meter>, and a control, <button type="button">a button</button>.

## An embedded page

<iframe src="assets/embed.html" title="A local HTML page" width="640" height="320" loading="lazy"></iframe>

Remote embeds, such as a video from another site, need the network and the other site's permission. This one is a local file and works offline.

## A video from another site

<iframe src="https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ" title="Big Buck Bunny, a short film by the Blender Foundation" width="640" height="360" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

This is the one remote embed in the project: a privacy-enhanced YouTube player. Offline the frame stays empty; [watch it on YouTube](https://www.youtube.com/watch?v=aqz-KE-bpKQ) instead. Pages can also run scripts: see [Scripts and the Power API](#/power).

<!--pmd
id: "power"
title: "Scripts and the Power API"
parent: "content"
tags: ["gallery"]
updated: {"date":"2026-10-14"}
-->
# Scripts and the Power API

A script on a page can change how the reader behaves. These are five of the six calls of `window.PMD`, one button each; the sixth, `present`, is the page's own **Present** option, shown on [Presentation](#/presentation). Nothing here is saved.

<div class="demo-power">
<button type="button" data-power="render">renderMarkdown</button>
<button type="button" data-power="float">floatContent</button>
<button type="button" data-power="fill">fillContent</button>
<button type="button" data-power="lens">lens</button>
<button type="button" data-power="virtual">addVirtualPage</button>
</div>

<p class="demo-power-status" role="status">Choose a call.</p>

## A string, rendered

<div id="power-render" class="demo-power-box">The generated Markdown will replace this text.</div>

## A card that floats

<div id="power-card" class="demo-power-box">
<strong>A movable card</strong>
<p>Drag its header, resize its corner, then close it: it returns here.</p>
</div>

## A stage that fills the page

<div id="power-stage" class="demo-power-box">
<strong>A takeover</strong>
<p>This could be an iframe, a canvas, a dashboard or a map. Press <kbd>Esc</kbd> or the close button to leave.</p>
</div>

## A lens, a virtual page and slides

The lens keeps only the pages tagged `visual` in the sidebar, search and graph. The virtual page appears under this one in the sidebar, and the slides turn the sections of this page into a deck.

<script>
(() => {
  const root = document.querySelector('#content .demo-power')
  const status = document.querySelector('#content .demo-power-status')
  if (!root || !status || !window.PMD) return
  const say = text => { status.textContent = text }
  const button = name => root.querySelector('[data-power="' + name + '"]')
  const stops = {}
  const calls = {
    render() {
      const markdown = '**Rendered** by the same pipeline as the page: inline math $x^2+y^2=r^2$, and a live query.\n\n' + '{{pages parent="content" sort="title" limit="3" view="cards"}}'
      PMD.renderMarkdown(markdown, { target: '#power-render' }).then(() => say('renderMarkdown: the string went through the page renderer.'))
    },
    float() {
      stops.float?.()
      stops.float = PMD.floatContent('#power-card', { anchor: button('float'), title: 'A floating card' })
      say('floatContent: close the panel to put the card back.')
    },
    fill() {
      stops.fill?.()
      stops.fill = PMD.fillContent('#power-stage', { closeButton: true })
      say('fillContent: Esc or the close button returns the page.')
    },
    lens() {
      if (stops.lens) { stops.lens(); stops.lens = null; say('lens: every page is back.'); return }
      stops.lens = PMD.lens('tag="visual" sort="title"')
      say('lens: the sidebar, search and graph show only the visual pages. Press again to restore.')
    },
    virtual() {
      if (stops.virtual) { stops.virtual(); stops.virtual = null; say('addVirtualPage: removed.'); return }
      stops.virtual = PMD.addVirtualPage({ id: 'demo_virtual', title: 'A page made by a script', parent: 'power', markdown: '# A page made by a script\n\nIt lives in this browser tab only: reload and it is gone.' })
      say('addVirtualPage: look under this page in the sidebar. Press again to remove it.')
    }
  }
  root.addEventListener('click', event => {
    const target = event.target.closest('[data-power]')
    if (target && calls[target.dataset.power]) calls[target.dataset.power]()
  })
})()
</script>

<!--pmd
id: "captions"
title: "Captions and cross-references"
parent: "content"
updated: {"date":"2026-12-29"}
-->
# Captions and cross-references

A caption gives any item a number that follows from where it stands, and a link with no text names it.

:::figure The accent palette, drawn as an SVG and named for links {#palette}
![An accent palette drawn as an SVG](assets/palette.svg)
:::

:::table The three kinds of caption {#kinds}
| Kind | Label | Sits |
| --- | --- | --- |
| figure | Figure | below the item |
| table | Table | above it |
| equation | (1) | beside the formula |
:::

:::equation {#pythagoras}
$$
a^2 + b^2 = c^2
$$
:::

:::figure A local page, set apart as a figure {#sandbox}
<iframe src="assets/embed.html" title="A page set apart as a figure" width="420" height="120"></iframe>
:::

:::figure A diagram with a caption {#flow}
```mermaid
flowchart LR
  Label["{#flow}"] --> Number[Figure number] --> Link["An empty link"]
```
:::

:::figure Rain at two stations {#rain}
```chart
{
  "data": "assets/weather.csv",
  "mark": "line",
  "x": "month",
  "y": { "field": "rain_mm", "label": "Rain (mm)" },
  "color": "station",
  "height": 200
}
```
:::

:::figure A map with a caption {#walk}
```map
{ "base": "none", "legend": false, "layers": [{ "file": "assets/lake-walk.geojson", "color": "#e8833a", "label": "{name}" }] }
```
:::

:::figure Three lines of code, captioned like any figure {#listing}
```python
def number(items):
    for place, item in enumerate(items, start=1):
        yield f"Figure {place}. {item}"
```
:::

:::figure A caption can hold *emphasis*, $x^2$ and [a link](#/images) {#loop}
![A day over the ridge, looping](assets/day.mp4 "GIF mode")
:::

## Links that name their target

On this page: [](#palette), [](#kinds), [](#pythagoras), [](#sandbox), [](#flow), [](#rain), [](#walk), [](#listing) and [](#loop). On others: the cover in [](#/images#cover), the table in [](#/layout#alignment) and the formula in [](#/math#quadratic). A page link works the same way: [](#/math).

Obsidian's wiki links may name a page by its title and a heading by its text, in any case: [[math]] and [[Math#Matrices, sums and cases]] lead to the same places as their addresses.

Every caption of the project is also listed on one page: [all figures, tables and equations](#/figures).

<!--pmd
id: "look"
title: ":demo: Look and navigation"
parent: "home"
updated: {"date":"2026-10-05"}
showUpdated: false
description: "Every way to change how the portable.md reader looks and moves: theme, table of contents, tree, page graph and the reading surface."
-->
# What you can change

The tree, the graph and the table of contents are drawn from the project's own shape, so this demo is built to show them. Follow the [Look and feel tour](#/journey/look-and-feel-tour) or choose a card.

{{pages parent="look" view="cards"}}

<!--pmd
id: "theme"
title: "Theme, accent and custom CSS"
parent: "look"
tags: ["visual"]
updated: {"date":"2026-12-29"}
-->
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

![The same ramp, drawn as an SVG image](assets/palette.svg)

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

<!--pmd
id: "toc"
title: "Table of contents"
parent: "look"
tags: ["visual"]
updated: {"date":"2026-10-03"}
-->
# Table of contents

The utility panel lists the headings of the page you are reading, nested by level. The entry for the section on screen is highlighted as you scroll, and a click jumps to a heading.

## Levels

Every heading from level one to level six appears, indented under the nearest heading above it.

### A third-level heading

Third-level headings nest under their second-level parent.

#### A fourth-level heading

And fourth-level headings under that.

##### A fifth-level heading

The outline keeps going.

###### A sixth-level heading

Six is the deepest level. [Jump back to the top of the page](#/toc).

## Skipped levels

A page does not have to descend one level at a time.

#### Straight from level two to level four

The outline needs no empty wrapper for the skipped level.

## Why headings matter

Headings feed the table of contents, the sections shown in search results and the links you can copy. Hover a heading and use its link icon to copy an address that opens the page at that point.

## A long section

A table of contents earns its place on a long page. This section and the ones below are here to give the page enough length to scroll, so the highlighted entry has somewhere to go.

Readers rarely read a long page top to bottom. They scan headings, jump to the part they need, and come back. A good outline is therefore a promise: the headings say what is under them, in the order a reader would look for it.

## Another long section

Keep headings short and specific. "Skipped levels" tells a reader more than "More details", and it survives being read out of context in a search result.

When a section grows past a screen, split it with a lower-level heading rather than a longer title. The outline then shows the shape of the argument as well as its parts.

## A last section

The panel also works on a phone, where it sits behind the utility panel button and closes itself after a jump.

## Notes on this page

These headings are the exhibit: three levels of nesting, a skipped level, and enough sections to scroll.

<!--pmd
id: "tree"
title: "Tree shapes"
parent: "look"
updated: {"date":"2026-12-29"}
-->
# Tree shapes

The tree in the sidebar is the project's hierarchy. Each page names its parent, and the order of the bundle sets the order of siblings. This project gives it three shapes.

| Shape | Where to look |
| --- | --- |
| **Wide**: many siblings | [Content](#/content) has seventeen children |
| **Nested**: groups inside groups | Diagrams, Media and Transclusion each hold their own pages |
| **Deep**: a long chain | [Seven levels down](#/depth7) |

Levels one to six of the chain are **simple folders**: navigation-only nodes with no page of their own. They appear in the tree, the breadcrumbs and the graph, and a link to one points at its children.

**Try:** fold and unfold a branch with the arrow beside its title, click a parent's title to open it, then follow the deep chain and watch the breadcrumbs grow.

<!--pmd
id: "depth1"
title: "Level 1"
parent: "tree"
kind: "folder"
updated: {"date":"2026-10-02"}
-->

<!--pmd
id: "depth2"
title: "Level 2"
parent: "depth1"
kind: "folder"
updated: {"date":"2026-10-02"}
-->

<!--pmd
id: "depth3"
title: "Level 3"
parent: "depth2"
kind: "folder"
updated: {"date":"2026-10-02"}
-->

<!--pmd
id: "depth4"
title: "Level 4"
parent: "depth3"
kind: "folder"
updated: {"date":"2026-10-02"}
-->

<!--pmd
id: "depth5"
title: "Level 5"
parent: "depth4"
kind: "folder"
updated: {"date":"2026-10-02"}
-->

<!--pmd
id: "depth6"
title: "Level 6"
parent: "depth5"
kind: "folder"
updated: {"date":"2026-10-02"}
-->

<!--pmd
id: "depth7"
title: "The bottom"
parent: "depth6"
updated: {"date":"2026-10-02"}
-->
# The bottom

You are seven levels below Tree shapes. The breadcrumbs above show the whole chain, and the graph keeps this branch folded until you open it.

[Back to the top of the chain](#/tree)

<!--pmd
id: "graph"
title: "Page graph"
parent: "look"
tags: ["visual"]
updated: {"date":"2026-12-29"}
-->
# Page graph

The graph draws the relationships between pages: hierarchy, tags, journeys and links. It changes whenever the project changes shape, which is why this demo has so many shapes.

## Open it

Use the graph in the utility panel, or press <kbd>G</kbd> for the fullscreen graph. Drag a node, pan and zoom, then open a page from it. None of that rewrites the Markdown.

## What you are looking at

| You see | Because |
| --- | --- |
| A grey outlined node | A [simple folder](#/tree) |
| A node tinted with the accent color | A page with nothing below it |
| A diamond labeled `#gallery (14)` | A tag shared by more than five pages becomes a hub; click it to open the tag's page |
| Lines between the pages tagged `visual` | A tag with five pages or fewer links them directly; rest the pointer on one to see the tags |
| Dashed gray lines when you hover a page | Markdown links between pages |
| Directed lines | The steps of a journey |
| A house, an **a** and an arrow | The Home, [Glossary](#/demo_glossary) and [References](#/demo_references) pages |

## Fullscreen controls

Under **Graph display** in the fullscreen view:

- **Expand all** opens every folded branch.
- **2D** arranges the whole graph as a fern, so the size of every branch is visible at a glance. It is flat: drag to pan it like a map. The small graph follows.
- **GPU / CPU** chooses where the layout is computed.
- The slider beside **Page names** enlarges the names from 100% to 200%.
- The checkboxes show or hide tag links, Markdown page links and journey links.

## Smaller graphs inside a page

A page query can draw a graph of just the pages it selects. This one shows the pages of the Content tour:

{{pages journey="content-tour" view="graph"}}

And this one the children of Content:

{{pages parent="content" view="graph"}}

<!--pmd
id: "reading"
title: "Reading surface"
parent: "look"
tags: ["visual","interactive"]
updated: {"date":"2026-12-29"}
-->
# Reading surface

Everything a visitor can change without touching the project. None of it is saved in the Markdown.

| Control | What it does |
| --- | --- |
| <kbd>T</kbd> | Cycles the theme |
| The reading-width button or <kbd>F</kbd> | Switches between page width and full width on wide screens |
| <kbd>A</kbd> or <kbd>Q</kbd> | Shows or hides the sidebar |
| <kbd>D</kbd> | Shows or hides the utility panel, with the graph and the table of contents |
| <kbd>W</kbd> or <kbd>Z</kbd> | Shows or hides the header with the breadcrumbs |
| <kbd>G</kbd> | Opens the fullscreen graph |
| <kbd>Ctrl</kbd>/<kbd>Cmd</kbd>+<kbd>K</kbd>, <kbd>/</kbd> or <kbd>S</kbd> | Focuses the search |
| <kbd>?</kbd> | Lists every shortcut |
| <kbd>Esc</kbd> | Closes panels and overlays |

## Floating previews

Click the eye beside a link such as [Page graph](#/graph) to preview the page beside the one you are reading. Pin the preview to keep it, move and resize it, follow a link inside it, and open a pop-out note where one is offered. Glossary terms such as **page query**, citations such as the pocket guide[@demo-guide] and footnote markers need no click: hover or focus them to read their note.

> [!NOTE]
> **On a phone** the eye is not shown, so a link cannot be previewed there: follow it instead.

## Search, breadcrumbs and paper

The search looks through titles, text, tags and the words of drawings: try a word you read in [one](#/drawings). A result opens its page with the words marked. In the breadcrumbs, rest on a page for its siblings, or on the arrow after the last one for the pages below it. Drag the edge of the sidebar to make it wider.

The printer beside the table of contents opens [the print page](#/print): this page, a branch or the whole project, with a cover, contents, page numbers and footnotes on the sheet that calls them.

## Images and the lightbox

Click any image, GIF-mode loop or Canvas card to open it in the lightbox, and zoom and drag inside it. See [Images and emoji](#/images).

## Tags and related pages

A tag written in the text, such as #gallery or #visual, links to the page that lists every page carrying it: hover or focus it for the list, or click for [the tag's own page](#/tag/interactive). Under a tagged page, **See also** ranks the pages that share its tags and shows which ones, with the tags counted once there are more than two.

## Journeys

When a page belongs to a journey, its footer offers to follow the path. **From this page** and **From the start** choose where to begin, and **Leave journey** returns to ordinary navigation. Try the [Look and feel tour](#/journey/look-and-feel-tour), or the [Reading tour](#/journey/reading-tour), whose middle step is [a long page](#/long_read) that shows the bar filling.

## Slides

A page with a presentation setting offers **Present**. See [Presentation](#/presentation).

## On a phone

Swipe right for the sidebar and left for the utility panel, then swipe back to close. Wide tables, code blocks, the graph, the breadcrumbs and the image view keep their own drags.

The eye of a floating preview and the reading-width button need a screen wider than 1,000 px, so a phone does not show them; the keys listed above need a keyboard.

<!--pmd
id: "long_read"
title: "A long read"
parent: "look"
updated: {"date":"2026-10-20"}
-->
# A long read

One page with a great deal to read, so that the journey bar, the table of contents and the heading links have something to follow.

## Why this page is long

The [Reading tour](#/journey/reading-tour) has three steps, and this is the middle one. Most pages here fit on a screen or two, which is not enough to see what a journey does while you read. This one runs on for a long time, with many headings, so that every part of the reader that keeps track of your place has room to show it.

Scroll slowly. Along the foot of the window, the journey bar fills as you go, and its track carries a tick for every heading of this page. Beside the text, the table of contents marks the heading you are under.

## The bar at the foot of the window

The bar names the journey and the step you are on, and counts the pages of it that you have visited. Its track has a tick for every page and every heading of the tour, so a page with many headings shows many ticks. Previous and next buttons lead to the neighbouring steps, and the cross leaves the journey. While a journey is active, the sibling links and the **See also** list at the end of a page make way for it, because a journey has its own order.

The fill follows the scroll position. Each page takes a stretch of the track as long as the page is: pages are weighted by their length, so this long page takes up most of the Reading tour, and the short pages on either side a small stretch each. The ticks turn to “read” as the fill passes them.

### What counts as read

The bar follows where you are, not the clock. Skim to the foot of the page and the fill reaches the end of that step; scroll back up and it follows you back. The pages you have opened are remembered in this browser, which is how the bar counts them.

### Leaving and returning

The cross leaves the journey and puts the ordinary navigation back; the page you are on stays where it is. Opening a page of a tour offers the tour again, from that page or from the start.

## The table of contents follows you

On a wide window, the table of contents lists the headings of the page in the utility panel. The one you are under is marked, and it changes as you scroll. Click any entry to jump to it; the address of the page gains that heading, so the position can be shared or bookmarked.

On a phone the utility panel opens with a swipe to the left. It is the quickest way to cross a page like this one, and the clearest picture of its shape: sections, with subsections inside some of them.

## Headings are signposts

A long page is easier to cross when its headings tell the reader what each part is for. A good heading names the question the section answers, or the thing it describes, in a few words. It does not need a verb, and it never needs to repeat the page title.

The levels should say how the parts relate. A second-level heading opens a section of its own; a third-level heading belongs to the section above it. Skipping a level, from a second straight to a fourth, leaves a hole in the table of contents.

### Short, then specific

Put the shortest accurate words first, and add detail only where two headings would otherwise look alike. “Options” and “Options for tables” can sit on one page; “More about the options you can set” cannot be scanned.

### One idea for each section

When a section begins to answer two questions, split it. Two small sections cost two lines in the table of contents and two ticks on the journey bar, and each gets its own link that others can follow.

## Paragraphs that can be skimmed

Most readers skim before they read. The first sentence of a paragraph should carry its point, and the rest should support it. A reader who stops after the first line has still learned something; one who goes on finds the evidence.

Keep paragraphs to a few sentences. A screen full of unbroken text asks for effort before it has earned any, and on a phone it fills the whole window. White space between paragraphs is not waste: it is where the eye rests.

## Lists, tables and quotations

A list suits items that stand side by side and could be reordered without harm. A numbered list suits steps that happen in order. A table suits facts that have two dimensions, such as an option, its default and its effect.

A quotation is for words that someone else wrote, with the source beside them. Setting a plain remark as a quotation only makes it look more important than it is.

## Links that explain themselves

A link should say where it goes before it is followed. “See the [table of contents](#/toc)” tells the reader what they will find; “click here” tells them nothing, and a screen reader that lists the links of a page reads out a column of identical words.

Link to the page that answers the question, not to the front door of the topic. The floating preview, offered beside each link on a wide screen, lets a reader look before leaving, which makes a precise link even more useful.

## Code, formulas and figures

Show code in a block of its own, with its language named, so that it is highlighted and can be copied in one click. Keep the lines short enough to read without scrolling sideways, and say what the code does in the sentence before it.

A figure belongs next to the paragraph that refers to it, with a caption that says what to notice. A figure that needs a page of explanation is the wrong figure.

### Numbers and captions

Where a project numbers its headings, figure and table captions take the number of their page, so a reference such as “Figure 2.1” never has to be corrected by hand when pages move.

## Reading width

A line of text is easiest to read when it holds roughly sixty to eighty characters. On a wide screen the reader keeps its article column narrower than the window, and the width button offers the full window for the tables and diagrams that need it. On a phone, the column is the screen.

## Reading in the dark

The <kbd>T</kbd> key switches between the light and the dark theme without leaving the page. A page written well for one reads well in the other, because it names its colors by role rather than by value: the ink, the paper, the accent.

## Plain words

Short, common words travel further than long, rare ones. “Use” does the work of “utilize”, and “show” the work of “demonstrate”. A reader in a second language, or in a hurry, or on a small screen, will thank you for each one.

Keep one word for one thing. If the page says “journey” in one paragraph and “path” in the next, the reader will wonder whether they are different. Pick the term, and let the [glossary](#/demo_glossary) carry its definition.

### Terms the reader may not know

Define a term where it first appears, in a clause, rather than sending the reader away: “a bundle, the single file that holds every page”. A term that is used on many pages deserves a glossary entry, so that hovering it shows the definition without a click.

### Names that stay put

A page title can change at any time, but the identity of a page is its ID. Links follow the ID, so a title can be improved without breaking anything that points to it.

## Examples earn their place

An example is worth a paragraph of explanation, when it is the right one. Pick the smallest case that shows the point, and say what to look at before the reader sees it. If the example is long, put the explanation after a short version and the long version below.

Real examples beat invented ones. A sentence taken from the project itself has details the reader can check; “foo” and “bar” have none, and teach only the shape.

## One page for each question

A page answers one question well, or a small family of questions that belong together. When it starts to answer a second, unrelated question, the second belongs on a page of its own, under the same parent, where the tree, the graph and the search can find it.

The test is simple: could someone arrive at this section from a link and want only this? If so, it is a page.

### When a page has grown too long

A long page is fine when its parts depend on each other, as in a tutorial, a chapter or a specification. It is a problem when its parts are independent: then it is a folder in disguise. Move the independent parts into child pages, and leave the parent with a short introduction and a list of its children.

### Keeping the links alive

When a section moves to a page of its own, leave a line behind that links to it. Readers who arrive from an old link find the new place in one click.

## Tone

Write the way you would explain it across a table. Address the reader as “you”, use “we” only for what the authors really did together, and keep the passive voice for when the actor does not matter. A warm, direct tone is easier to follow than a formal one, and it is easier to translate.

Avoid hedges that say nothing: “basically”, “simply”, “just”. If a step is simple, the reader will see it; if it is not, the word makes them feel slow.

## Evidence and sources

A claim that can be checked should say where. A source named in the text, or a link to it, lets the reader judge for themselves, and lets the author find out later whether the claim still holds.

Where a project keeps a list of references, a short citation in the text shows the full entry when it is hovered. That keeps the paragraph readable and the source one click away.

## Dates and revisions

A page that records when it was last changed tells the reader how far to trust it. The line at the foot of this page shows its date; a short note beside the date can say what changed, which is kinder than leaving the reader to compare two versions.

Change a long page in small steps. Keep its headings stable, because each heading is also a link that others may have saved, and a renamed heading breaks that link without anyone noticing.

## Pictures, and their words

An image carries meaning that the text does not, so it needs words of its own: a description for the reader who cannot see it, and a caption for the reader who can. The description says what the image shows; the caption says why it is there.

Do not put text inside an image if it can be text on the page. Text in the page can be searched, copied, resized, translated and read aloud; text in a picture can be none of these.

## Color and contrast

Color should never be the only way to tell two things apart. A chart that distinguishes its lines by hue alone is unreadable for a good many readers, and for everyone on a bright screen at noon. Add a label, a shape or a pattern.

Check the contrast between text and its background in both themes. Light gray on white and dark gray on black both pass for design until someone has to read a paragraph of it.

## For the reader who comes back

Many readers return to a long page for one thing: a command, a number, a definition. They will scan the headings first, so make those the index of the page. Keep the thing they came for under a heading that names it exactly.

A table near the top that lists the main points, each linked to its section, is a cheap and reliable index. The table of contents does the same thing automatically, without an author keeping it in step.

## A short checklist

Before publishing a long page, read only its headings, top to bottom. Do they tell the story of the page? Then read only the first sentence of every paragraph. Does the argument survive? Last, look at the page in the other theme and on a narrow screen.

If all three pass, the page is ready. If one does not, the fix is usually at the level of the headings, not the sentences.

## When the page ends

A long page should end on something: a summary, a next step, or the link to what comes after. In a journey, the next step is already waiting in the bar.

The last step of this tour is the [table of contents](#/toc): the very list that has followed you down this page.

<!--pmd
id: "page_options"
title: "Per-page options"
parent: "look"
updated: {"date":"2026-12-29","note":"Added aliases, heading numbers and sharing"}
headingNumbers: "1.1 {title}"
-->
# Per-page options

A few lines in a page's header change how that page behaves. This project uses each one somewhere.

| Header | Effect | See it here |
| --- | --- | --- |
| `kind: "folder"` | A navigation-only folder with no body | [The deep chain](#/tree) |
| `kind: "glossary"`, `kind: "references"` | Shared terms and sources, with their own graph symbols | [Glossary](#/demo_glossary), [References](#/demo_references) |
| `kind: "figures"`, `kind: "journal"` | An introduction above the list of figures; dated entries with a calendar | In other projects |
| `aliases: ["addresses"]` | A former ID that still leads to the page | [Links and addresses](#/addresses) |
| `presentation: "h2"` | Offers **Present**, which turns sections into slides (split at `h1`, `h2`, `h3` or `---`) | [Presentation](#/presentation), [Slides between rules](#/slides_rules) |
| `headingNumbers: "1.1 {title}"` | Numbers this page's headings, whatever the project does | This page |
| `showUpdated: false` | Hides the "Last updated" line | Every hub page |
| `updated: {"date":"…","note":"…"}` | Shows the date and a short note | Under the title of this page |
| `seoTitle`, `description`, `image`, `imageAlt` | The page's own title, text and picture for search engines and shared links | The home page |
| `noindex: true` | Asks search engines to skip the page | [Everything, back to back](#/stress) |
| `title: ":book: Name"` | Draws an emoji in the sidebar, the breadcrumb, search and links | [Content](#/content) and [Look and navigation](#/look) |
| `tags: ["…"]` | Group pages for queries, the graph and **See also** | The gallery pages |

The three tours are not in any header: journeys are listed in the project's `pmd.json`, each an ID, a title and its pages in order.

## A header, as source

````md
<!--\pmd
id: "example"
title: "An example page"
parent: "home"
tags: ["gallery","visual"]
updated: {"date":"2026-10-05","note":"Added the example"}
-->
# An example page
````

<!--pmd
id: "demo_glossary"
title: "Glossary"
parent: "home"
kind: "glossary"
updated: {"date":"2026-10-05"}
showUpdated: false
-->
# Glossary

H2 headings define terms. An `Aliases:` line adds other names that are recognized in page text.

## Bundle

Aliases: Markdown bundle

The single Markdown file that holds every page header and body.

## Simple folder

A navigation-only page with no body of its own. It shows in the tree, the breadcrumbs and the graph.

## Journey

A named reading sequence across pages, independent of the tree.

## Page query

A directive that selects pages by their metadata and draws a live list, cards, table, timeline or graph.

## Transclusion

Reusing a page or section from its original source, shown with an attribution.

## Table of contents

Aliases: TOC

The outline of the current page's headings, in the utility panel.

## Page graph

The drawing of relationships between pages: hierarchy, tags, journeys and links.

<!--pmd
id: "demo_references"
title: "References"
parent: "home"
kind: "references"
updated: {"date":"2026-10-05"}
showUpdated: false
-->
<!-- pmd-reference-style: author-year -->
# References

Reusable entries have H2 IDs. Cite one with its ID in brackets, such as `[@tufte-2001]`.

## tufte-2001

<!-- pmd-reference: {"id":"tufte-2001","type":"book","title":"The Visual Display of Quantitative Information","author":[{"family":"Tufte","given":"Edward R."}],"issued":{"date-parts":[[2001]]},"edition":"2","publisher":"Graphics Press","publisher-place":"Cheshire, CT"} -->

The second edition of a book first published in 1983.

## bringhurst-2004

<!-- pmd-reference: {"id":"bringhurst-2004","type":"book","title":"The Elements of Typographic Style","author":[{"family":"Bringhurst","given":"Robert"}],"issued":{"date-parts":[[2004]]},"edition":"3","publisher":"Hartley & Marks","publisher-place":"Point Roberts, WA"} -->

Version 3.0 of a book on the craft of setting type.

## demo-guide

<!-- pmd-reference: {"id":"demo-guide","type":"document","title":"Pocket field guide","author":[{"literal":"portable.md"}],"issued":{"date-parts":[[2026]]},"citation-label":"Pocket guide","note":"A one-page synthetic PDF included with this project"} -->

A one-page document included with this project. [Open the PDF](assets/guide.pdf).

## kernighan-ritchie-1988

<!-- pmd-reference: {"id":"kernighan-ritchie-1988","type":"book","title":"The C Programming Language","author":[{"family":"Kernighan","given":"Brian W."},{"family":"Ritchie","given":"Dennis M."}],"issued":{"date-parts":[[1988]]},"edition":"2","publisher":"Prentice Hall","publisher-place":"Englewood Cliffs, NJ"} -->

A book with two authors.

## abelson-1996

<!-- pmd-reference: {"id":"abelson-1996","type":"book","title":"Structure and Interpretation of Computer Programs","author":[{"family":"Abelson","given":"Harold"},{"family":"Sussman","given":"Gerald Jay"},{"family":"Sussman","given":"Julie"}],"issued":{"date-parts":[[1996]]},"edition":"2","publisher":"MIT Press","publisher-place":"Cambridge, MA"} -->

A book with three authors.

<!--pmd
id: "stress"
title: "Everything, back to back"
parent: "home"
updated: {"date":"2026-10-05"}
showUpdated: false
description: "Every page of the project on a single page: a feature list and a performance probe."
noindex: true
-->
# Everything, back to back

Every page of this project, one after another, on a single page. It is two things at once:

- **A feature list.** The table of contents lists every kind of content and every look-and-navigation topic: the content pages first, then the look and navigation ones.
- **A performance probe.** One page that holds every diagram, table, viewer, formula and code block of the project is the heaviest page the reader is asked to draw here. Time how long it takes to open, scroll and search.

<!-- Generated between the markers from the other pages. Edit those pages, not this block. -->
<!-- stress:begin -->

# Text and typography

Inline marks, paragraph flow, lists, tasks and emoji.

## Inline marks

**Bold** · *italic* · ***both*** · ++underline++ · ~~retired~~ · ==highlight== · ||spoiler|| · H~2~O · x^2^ · `code` · <kbd>Ctrl</kbd>+<kbd>K</kbd>

-# Subtext sits quietly beneath a main idea.

A comment between double percent signs stays in the source and never reaches readers: %%like this one%%.

%%
A block comment can hold several lines.
%%

The marks nest: ==**bold inside a highlight**==, ++underline with `code` inside++, **bold with ==a highlight== and H~2~O**, and ||a spoiler hiding **bold**, `code` and [a link](#/content)||.

## Paragraph flow

A soft break keeps the line in the same paragraph.  
This line follows two trailing spaces.

> A quotation keeps its own voice, and can run to a second paragraph.
>
> That second paragraph stays inside the quotation.

<left>Left aligned</left>

<center>Centered</center>

<right>Right aligned</right>

---

## Lists and tasks

- An unordered item
  - A nested item
    - A third level
- Another item

1. A first step
2. A second step
   1. A sub-step
3. A third step

- [x] A completed task, saved in the source
- [ ] An open task, saved in the source
- [?] A reader checkbox: click it, it is not saved

Boxes also stand in a line or a cell: [x] booked, [ ] packed, [?] ready to go.

1) A list can count with a parenthesis
2) and keep the caret's own marks: `*`, `+` and `-` all start a bullet

## Emoji :sparkles:

Built-in :rocket: :sparkles: :books: :tada: and a project emoji :demo: from `emoji`, in headings too. Raw unicode passes through: 🚀 🎉 and joined sequences such as 👩‍🚀 and 👨‍👩‍👧‍👦.

## Variables

This project is {{project.title}}, this page is {{page.title}}, and {{product}} {{version}} come from `variables`. In code they stay as written: `{{product}}`.

## Edge cases that stay quiet

Escaped markup stays literal: \*not italic\*, \==not highlighted\==, \`not code\`.

Delimiters around nothing are not marks: `== ==` stays == ==, `^ ^` stays ^ ^, `++ ++` stays ++ ++.

Strikethrough keeps its tildes: ~~struck~~ next to H~2~O.

A very long unbroken string wraps inside the column instead of widening the page: Pneumonoultramicroscopicsilicovolcanoconiosis_and_then_some_more_characters_without_any_spaces_to_break_on.

## Reading measure

Good typography is mostly a matter of line length and rhythm. The reader sets text in a column of about seventy characters, because eyes lose their place on lines much longer than that. On a wide screen, the reading-width button lets the column use the whole window; on a phone, the column simply fills the screen.

Headings, quotes and lists keep their own spacing, so a page that mixes them still reads as one voice. Try the width button, then come back to this paragraph.

# Links and addresses

Every way a page can point at another place, in the project and outside it.

## Pages and headings

| Leads to | Link |
| --- | --- |
| A page, by its ID | [Math](#/math) |
| A heading of it | [Matrices, on the Math page](#/math#matrices-sums-and-cases) |
| A place on this page | [Other sites](#other-sites) |
| A page, named by its own title | [](#/canvas) |
| A heading, named by its own words | [](#/math#sets-and-symbols) |
| A caption, named by its number | [](#/images#cover) |
| A page, by a former ID (`aliases`) | [This page, once called "addresses"](#/addresses) |

A reference-style link keeps its address apart: [the page graph][links-graph], with a title to read on hover.

[links-graph]: #/graph "How the pages relate"

## Wiki links

Obsidian's short forms: [[math]] by ID, [[Page graph]] by title in any case, [[math#Display]] by a heading's words, [[canvas|a board of cards]] with a text of its own, and [[#Pages and headings]] on the same page.

## A heading with a `name` of its own {#own-name}

`{#own-name}` ends this heading, so [](#own-name) keeps working when its words change.

## The same words twice

A repeated heading gets a number after its address: this is [the first](#the-same-words-twice).

## The same words twice

And this is [the second](#the-same-words-twice-1).

## Café, Кириллица, 日本語

An address keeps the letters of any script: [](#café-кириллица-日本語).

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

[The pocket guide](assets/guide.pdf) opens as the browser likes, and [the same file](assets/guide.pdf "download") is saved. A link titled `"text"` shows its file in the text viewer:

[A table as raw text](assets/surfaces.csv "text")

## Other sites {#other-sites}

A small arrow marks a link that leaves: [portable.md](https://portable.md/ "The home of the project"). A bare address becomes a link, https://portable.md/, and so does one in angle brackets, <https://portable.md/>, or an e-mail address, <hello@example.com>. `mailto:` gives it [other words](mailto:hello@example.com).

A picture can be a link too, with no arrow:

[![A ridge at noon](assets/ridge-noon.avif)](https://portable.md/)

# Callouts and spoilers

Asides with the right weight, and content that waits to be asked for.

## Alerts

> [!NOTE]
> Background worth keeping nearby.

> [!TIP]
> A practical improvement.

> [!IMPORTANT]
> A prerequisite or a key constraint.

> [!WARNING]
> A consequential problem to avoid.

> [!CAUTION]
> A risk that needs attention before acting.

> [!TIP] Text after the marker is the title
> As in Obsidian. GitHub shows the marker line as text instead.

> [!question] Obsidian's other kinds take the nearest color
> `question`, `todo`, `example`, `quote`, `bug` and the rest, in any case. An alias such as `faq` also titles its box.

> [!faq]- A folded callout
> A `-` after the marker starts it closed, with the spoiler's arrow.

> [!tip]+ A callout that folds, open at first
> A `+` after the marker lets a reader close it.

- A callout can stand in a list:
  > [!WARNING]
  > Its item goes on after it.

> [!NOTE] One inside another
> The outer callout.
>
> > [!IMPORTANT]
> > The inner one, with its own color.

:::spoiler Every other kind Obsidian has

> [!abstract]
> `abstract`, `summary`, `tldr`: a Note.

> [!summary]
> The same color, under its own name.

> [!tldr]
> And its third name.

> [!info]
> `info` and `todo`: a Note.

> [!todo]
> Something left to do.

> [!help]
> `question`, `help`, `faq`: a Note.

> [!example]
> `example`: a Note.

> [!quote]
> `quote` and `cite`: a Note.

> [!cite]
> A source, quoted.

> [!success]
> `success`, `check`, `done`, `hint`: a Tip.

> [!check]
> Verified.

> [!done]
> Finished.

> [!hint]
> A nudge.

> [!attention]
> `attention`: a Warning.

> [!failure]
> `failure`, `fail`, `missing`, `danger`, `error`, `bug`: a Caution.

> [!fail]
> It did not work.

> [!missing]
> Not found.

> [!danger]
> Stop here.

> [!error]
> Something broke.

> [!bug]
> Known, and not fixed.

> [!anything-else]
> A kind nobody knows is a Note.

:::

## Callout blocks

:::info
A callout holds **Markdown** and several blocks:

- a list
- with `code`

| And | a table |
| --- | --- |
| inside | the callout |
:::

:::success
A verified outcome.
:::

:::important A titled block
A key constraint. HackMD has no `:::important`; portable.md reads it like `> [!IMPORTANT]`.
:::

:::warning
A longer warning, with normal Markdown inside.
:::

:::danger
A concrete danger, not decorative red.
:::

## Spoilers

:::spoiler Click to reveal
Spoiler blocks are disclosure controls, not privacy controls.

```js
const answer = 6 * 7
```
:::

:::spoiler A spoiler holding a callout
:::success
A callout inside a spoiler.
:::
Text after the inner callout stays in the spoiler.
:::

Inline spoilers hide a word: the answer is ||forty-two||.

## Raw HTML disclosure

<details>
<summary>A plain details element</summary>
<p>The browser's own <code>details</code> and <code>summary</code> elements work as well, and look and open exactly like a spoiler block.</p>
</details>

## Quotations

> The reader keeps quotations visually quiet.
>
> > A nested quotation sits one level deeper.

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

![A small cover image](assets/sample-image.png)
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
| `code` in a cell | ==highlight== | [a link](#/content) |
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

# Code

Fenced blocks are highlighted by language and have a copy button. They are shown, not run; two kinds can also run, on [Code that runs](#/running).

## A dozen languages

```js
const pages = ["text", "code", "math"]
console.log(pages.map(title => title.toUpperCase()).join(" / "))
```

```python
def tour(stops):
    for number, stop in enumerate(stops, start=1):
        print(f"{number}. {stop}")
```

```ts
interface Page { id: string; tags: string[] }
const home: Page = { id: "home", tags: [] }
```

```bash
for file in assets/*.png; do
  echo "$file: $(wc -c < "$file") bytes"
done
```

```json
{ "title": "Everything", "accent": "#e8833a" }
```

```yaml
reader:
  theme: dark
  accent: "#e8833a"
```

```html
<figure>
  <img src="assets/sample-image.png" alt="A cover" width="160">
  <figcaption>Raw HTML in a code block stays text.</figcaption>
</figure>
```

```css
.demo-skin { --color-accent: #e8833a; border-radius: var(--r-md); }
```

```sql
SELECT title, updated FROM pages WHERE tags LIKE '%gallery%' ORDER BY updated DESC;
```

```rust
fn main() {
    let tags = ["gallery", "visual"];
    println!("{}", tags.join(", "));
}
```

```go
package main

import "fmt"

func main() { fmt.Println("hello, reader") }
```

```diff
- "accent": "#30a0c7",
+ "accent": "#e8833a",
```

## Aliases and plain text

`py` and `sh` are aliases for Python and Bash. A fence with no language stays plain:

```
No language: no highlighting, same spacing,
    and   the   whitespace   is   kept.
```

## A fence that contains a fence

````md
```js
console.log("a fence inside a fence")
```
````

## A wide block scrolls

```text
This line is deliberately far wider than the reading column so the block scrolls sideways instead of stretching the page or wrapping: 0123456789 0123456789 0123456789 0123456789 0123456789 0123456789 0123456789 0123456789
```

## Inline code

Use `inline code` for names, `a` `b` `c` side by side, and ``a `backtick` inside`` with a longer run.

# Code that runs

Two kinds of code block can do something here, without a server: Python runs when you press **Run**, and live cells run by themselves.

## Python, when you press Run

These results were saved with the page. Press **Run**, the triangle beside Copy, and roll again: every run gives other dice. The first run downloads Python, about 6 MB.

```python
import random
from collections import Counter

rolls = [random.randint(1, 6) + random.randint(1, 6) for _ in range(2000)]
for total, count in sorted(Counter(rolls).items()):
    print(f"{total:>2} {'█' * round(count / 12)} {count}")
```

<!-- pmd:outputs code=15e9e2ac -->

```text
 2 █████ 65
 3 █████████ 105
 4 ████████████ 149
 5 ████████████████████ 240
 6 ██████████████████████ 270
 7 ██████████████████████████ 309
 8 ████████████████████████ 283
 9 ███████████████████ 228
10 ████████████████ 188
11 █████████ 109
12 ████ 54
```

<!-- /pmd:outputs -->

Blocks share their variables, so this one reads your `rolls`. Run it after the first.

```python
from statistics import mean

print(f"{len(rolls)} rolls, {mean(rolls):.2f} on average")
print(f"{rolls.count(7) / len(rolls):.1%} were sevens")
```

<!-- pmd:outputs code=bcda4f8d -->

```text
2000 rolls, 7.03 on average
15.4% were sevens
```

<!-- /pmd:outputs -->

What you run stays on your screen: opening the page again shows the saved results.

## Live cells

Move the sliders. The flower is a cell that uses both values, so it draws itself again each time one changes.

```ojs
viewof waves = Inputs.range([2, 12], {label: "Waves", step: 1, value: 5})
```

```ojs
viewof turns = Inputs.range([1, 7], {label: "Turns", step: 1, value: 2})
```

```ojs
Plot.plot({
  width: 320, height: 320, axis: null, x: {domain: [-1, 1]}, y: {domain: [-1, 1]},
  ariaLabel: "A flower drawn from the two sliders",
  marks: [Plot.line(d3.range(0, 720 * turns + 1, 2).map(degrees => degrees * Math.PI / 180), {
    x: a => Math.cos(waves / turns * a) * Math.cos(a),
    y: a => Math.cos(waves / turns * a) * Math.sin(a),
    stroke: "var(--color-accent)", strokeWidth: 2
  })]
})
```

## A cell that reads a file

The rows come from `assets/weather.csv`, the file behind the [Charts](#/charts) page. Here the code is shown too (`echo`).

```ojs
viewof measure = Inputs.radio(new Map([["Rain (mm)", "rain_mm"], ["Temperature (°C)", "temp_c"]]), {label: "Show", value: "rain_mm"})
```

```ojs echo
Plot.plot({
  height: 220,
  x: {label: null, domain: [...new Set(weather.map(d => d.month))]},
  y: {label: null, grid: true},
  color: {legend: true},
  marks: [
    Plot.ruleY([0]),
    Plot.lineY(weather, {x: "month", y: measure, stroke: "station", marker: true, tip: true})
  ]
})
```

```ojs echo
weather = FileAttachment("assets/weather.csv").csv({typed: true})
```

The chart uses `weather` before the cell that loads it: cells run in the order they need one another, not the order on the page.

## Ordinary JavaScript

A `js run` cell shows what it gives to `display`:

```js run
const phrase = view(Inputs.text({label: "Type here", value: "Change this sentence"}));
```

```js run
const words = phrase.split(/\s+/).filter(Boolean);
display(html`<p><strong>${phrase.length}</strong> characters, <strong>${words.length}</strong> words, longest: <strong>${d3.greatest(words, word => word.length) ?? "none"}</strong></p>`);
```

With `echo` a cell shows its code too, and `ts run` takes TypeScript:

```ts run echo
interface Step { from: string; to: string; climb: number }
const steps: Step[] = [
  { from: "Bridge", to: "Spring", climb: 240 },
  { from: "Spring", to: "Shoulder", climb: 410 },
  { from: "Shoulder", to: "Summit", climb: 290 }
];
const total: number = d3.sum(steps, step => step.climb);
display(`${total} m of climbing, in ${steps.length} steps`);
```

## Cells that change by themselves

A cell can follow the clock, the theme or the width of the page:

```ojs
md`It is **${new Date(now).toLocaleTimeString("en")}**, on a ${dark ? "dark" : "light"} page ${Math.round(width)} pixels wide.`
```

One that yields shows each value in turn:

```ojs echo
moon = {
  const phases = ["🌑", "🌒", "🌓", "🌔", "🌕", "🌖", "🌗", "🌘"];
  for (let i = 0; ; i++) yield Promises.delay(700, html`<span style="font-size:3rem;line-height:1.2">${phases[i % 8]}</span>`);
}
```

A `mutable` value can be changed by another cell:

```ojs
mutable steps_taken = 0
```

```ojs
Inputs.button([["One step up", () => ++mutable steps_taken], ["Back to the hut", () => (mutable steps_taken = 0)]], {label: "Walk"})
```

```ojs
html`<progress max="12" value="${steps_taken}"></progress> ${steps_taken} of 12 steps`
```

A notebook file (`.ipynb`) is shown without running, on [Documents and data](#/documents).

# Math

KaTeX formulas, inline and display, with prices left alone.

## Inline

The mass–energy relation $E=mc^2$ stays in the sentence, and so does a braced number ${2+3}$. Prices such as $5 to $10 remain text.

## Display

:::equation {#quadratic}
$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$
:::

$$
\begin{aligned}
f(x) &= x^2 + 1 \\
f'(x) &= 2x \\
\int_0^1 f(x)\,dx &= \tfrac{4}{3}
\end{aligned}
$$

## Matrices, sums and cases

$$
A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}, \qquad
\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}
$$

$$
|x| = \begin{cases} x & \text{if } x \ge 0 \\ -x & \text{otherwise} \end{cases}
$$

## A number, colors and a box

$$
\textcolor{#e8833a}{T^2} = \frac{4\pi^2}{GM}\,a^3 \tag{Kepler}
$$

$$
\boxed{e^{i\pi} + 1 = 0} \qquad \underbrace{1 + 2 + \cdots + n}_{n\ \text{terms}} = \frac{n(n+1)}{2}
$$

## A formula wider than the page

It scrolls by itself, and the page stays where it is.

$$
\cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \frac{x^6}{6!} + \frac{x^8}{8!} - \frac{x^{10}}{10!} + \frac{x^{12}}{12!} - \frac{x^{14}}{14!} + \frac{x^{16}}{16!} - \frac{x^{18}}{18!} + \frac{x^{20}}{20!} - \frac{x^{22}}{22!} + \frac{x^{24}}{24!} - \frac{x^{26}}{26!} + \cdots
$$

## In a table, and in a heading: $a^2 + b^2$

| Shape | Area |
| --- | --- |
| Disc | $\pi r^2$ |
| Triangle | $\frac{1}{2}bh$ |

## Sets and symbols

$\mathbb{R} \subset \mathbb{C}$, $\forall \epsilon > 0\ \exists \delta > 0$, $\binom{n}{k}$, $\sqrt[3]{27} = 3$, $\vec{v} \cdot \vec{w}$.

## Math stays out of code

Inside code `$not math$` is literal, and so is a fence:

```text
$$ not math $$
```

# Diagrams

Thirty-five diagram types from Mermaid, drawn by the reader in the project's colors. They are grouped here by what they describe.

{{pages parent="diagrams" view="cards"}}

```mermaid
flowchart LR
  Text[Text in the page] --> Draw[The reader draws it]
  Draw --> Theme[In the current theme]
```

# Flows and structure

How things connect: steps, roles, messages, classes, states, records, requirements, systems and blocks.

## flowchart

A process, decision tree or dependency path. Label decisions and outcomes; split an unreadable tangle.

```mermaid
flowchart TD
  A[Start] --> B{Choice}
  B -->|yes| C[Do the thing]
  B -->|no| D[Stop]
```

## swimlane-beta

A process divided by responsibility. Keep lanes consistent and label handoffs between teams or systems.

```mermaid
swimlane-beta LR
  subgraph Author
    Draft[Write draft]
    Revise[Revise page]
  end
  subgraph Reviewer
    Check{Ready to publish?}
  end
  subgraph Publisher
    Publish[Publish page]
  end
  Draft -->|Request review| Check
  Check -->|Changes needed| Revise
  Revise --> Check
  Check -->|Approved| Publish
```

## usecase-beta

Actors and the goals a system supports. Show system boundaries and distinguish required included behavior from optional extensions.

```mermaid
usecase-beta
  direction LR
  actor Reader
  actor Author
  systemBoundary Wiki[Knowledge space]
    Browse(Browse pages)
    Search(Search notes)
    Edit(Edit a page)
  end
  Reader --> Browse
  Reader --> Search
  Author --> Edit
```

## sequenceDiagram

Messages between actors over time. Keep participants stable and distinguish alternatives from parallel work.

```mermaid
sequenceDiagram
  participant Reader
  participant PMD as portable.md
  Reader->>PMD: Open page
  PMD-->>Reader: Rendered Markdown
```

## classDiagram

Software types and their relationships. Use only attributes and methods supported by the source.

```mermaid
classDiagram
  class Page {
    +String id
    +String title
    +render()
  }
  Page <|-- Folder
  Page <|-- Glossary
```

## stateDiagram-v2

States and allowed transitions. Show a state machine, not a chronological task list.

```mermaid
stateDiagram-v2
  [*] --> Draft
  Draft --> Review: submit
  Review --> Published: approve
  Review --> Draft: changes
  Published --> [*]
```

## erDiagram

Data entities, keys and cardinality. Do not invent a relationship because two records share a word.

```mermaid
erDiagram
  PAGE ||--o{ TAG : carries
  PAGE {
    string id
    string title
  }
  TAG {
    string name
  }
```

## requirementDiagram

Trace requirements to verification and dependent elements. Preserve IDs and source evidence.

```mermaid
requirementDiagram

  requirement search {
    id: 1
    text: Pages must be findable
    risk: medium
    verifymethod: test
  }

  element index {
    type: index
  }

  index - satisfies -> search
```

## C4Context

People and systems, or containers within a system. Choose the right abstraction level and name boundaries.

```mermaid
C4Context
  title Reader and portable.md
  Person(reader, "Reader", "Reads the wiki")
  System(pmd, "portable.md", "Static wiki")
  System_Ext(host, "Static host", "Serves the files")
  Rel(reader, pmd, "Opens pages")
  Rel(pmd, host, "Fetches Markdown", "HTTPS")
```

## block-beta

A deliberate block arrangement or layered structure. Prefer flowchart when layout is secondary to connections.

```mermaid
block-beta
  columns 3
  reader(("Reader")):3
  space:3
  shell["Shell"] render["Renderer"] store[("Bundle")]

  reader --> shell
  shell --> render
  render --> store
```

## architecture-beta

Services, infrastructure groups and links. Diagram actual components rather than decorative cloud boxes.

```mermaid
architecture-beta
  group site(cloud)[Static site]
  service pages(server)[Pages] in site
  service assets(disk)[Assets] in site
  pages:R -- L:assets
```

## zenuml

A sequence diagram in ZenUML notation. PMD loads its pinned registration; do not relabel arbitrary Java-like code as a diagram.

```mermaid
zenuml
  title Page request
  @Actor Reader
  @Boundary Shell
  Reader->Shell.openPage(id) {
    Renderer.render(page)
  }
```

# Time, plans and journeys

How things unfold: schedules, histories, boards and the order of events.

## journey

A person’s experience across stages and actors. Scores must be supplied or explicitly labeled illustrative; this is distinct from a PMD reading journey.

```mermaid
journey
  title Reading a page
  section Arrive
    Open link: 5: Reader
    Skim headings: 3: Reader
  section Read
    Follow journey: 4: Reader
```

## gantt

A schedule with actual dates/durations/dependencies. Proposed plans must be labeled; do not convert update dates into commitments.

```mermaid
gantt
  title Release plan
  dateFormat YYYY-MM-DD
  section Writing
  Draft :a1, 2026-08-01, 7d
  Review :after a1, 3d
```

## timeline

Named historical periods/events. Keep dates factual and distinguish this authored diagram from a page-update timeline.

```mermaid
timeline
  title Bundle history
  2026-07 : First draft
  2026-08 : Review : Published
```

## gitGraph

Branch/merge history or a proposed workflow. A diagram does not create Git commits.

```mermaid
gitGraph
  commit id: "draft"
  branch review
  commit id: "edits"
  checkout main
  merge review
  commit id: "publish"
```

## kanban

An authored work-board snapshot. It is not a live task database; changes require source edits.

```mermaid
kanban
  Todo
    [Write intro]
  Doing
    [Review diagrams]
  Done
    [Ship bundle]
```

## eventmodeling

Commands, events and read models across a process. Keep order and system ownership explicit.

```mermaid
eventmodeling

tf 01 ui SearchUI
tf 02 cmd OpenPage
tf 03 evt PageOpened
tf 04 rmo JourneyReader ->> 03
```

# Data and charts

How much and how many: shares, positions, flows, series, comparisons and overlaps.

## pie

A small number of nonnegative parts of one whole. Use a table/bar chart when precise comparison matters.

```mermaid
pie title Page kinds
  "Articles" : 42
  "Folders" : 9
  "Glossary" : 3
```

## quadrantChart

Items positioned on two meaningful dimensions. Explain axes and the basis for placements.

```mermaid
quadrantChart
  title Effort and value
  x-axis Low effort --> High effort
  y-axis Low value --> High value
  Rewrite intro: [0.3, 0.8]
  Fix typos: [0.2, 0.3]
  New diagrams: [0.7, 0.7]
```

## sankey-beta

Quantities flowing between stages. Verify units and conservation assumptions; not a generic dependency graph.

```mermaid
sankey-beta

Search,Article,40
Search,Glossary,10
Article,Journey,25
```

## xychart-beta

Numeric comparisons or trends with labeled axes/units. Preserve measured data and avoid fabricated points.

```mermaid
xychart-beta
  title "Pages per month"
  x-axis [jan, feb, mar, apr]
  y-axis "Pages" 0 --> 60
  bar [12, 24, 38, 55]
  line [12, 24, 38, 55]
```

## radar-beta

Several comparable metrics on the same scale. Explain normalization; a table is clearer for exact values.

```mermaid
radar-beta
  title Page quality
  axis clarity["Clarity"], depth["Depth"], links["Links"], media["Media"]
  curve now["Now"]{3, 4, 2, 5}
```

## treemap-beta

Nested quantitative composition. Use meaningful nonnegative sizes and a stable hierarchy.

```mermaid
treemap-beta
"Bundle"
  "Articles": 42
  "Folders": 9
  "Glossary": 3
```

## packet

Bit fields in a packet/header. Validate offsets, widths and total size against the real format.

```mermaid
packet
  title Page record
  0-15: "Page id"
  16-31: "Flags"
  32-63: "Updated"
  64-127: "Title"
```

## venn-beta

Set membership and overlap. Do not imply measured overlap sizes without supporting data.

```mermaid
venn-beta
  title "Page kinds"
  set Tagged
  set Journey
  union Tagged,Journey["Both"]
```

# Maps and strategy

How ideas are arranged: hierarchies, causes, landscapes and grammars.

## mindmap

A concept hierarchy for exploration. Use page hierarchy or a list for straightforward navigation.

```mermaid
mindmap
  root((portable.md))
    Pages
      Tags
      Journeys
    Rendering
      Markdown
      Diagrams
```

## ishikawa-beta

Candidate causes grouped around a problem. Label hypotheses rather than presenting them as verified causes.

```mermaid
ishikawa-beta
  Page went stale
    People
      No owner
    Process
      No review date
```

## wardley-beta

A strategy map of user needs, dependencies and evolution. Explain positioning assumptions.

```mermaid
wardley-beta
  title Publishing chain
  anchor Reader [0.9, 0.7]
  component Page [0.75, 0.6]
  component Bundle [0.6, 0.4]
  Reader -> Page
  Page -> Bundle
```

## cynefin-beta

Situations classified by decision context. Explain the classification rather than implying scientific measurement.

```mermaid
cynefin-beta
  clear "Fix a typo"
  complicated "Restructure journeys"
  complex "Rewrite the manual"
  chaotic "Recover a lost bundle"
```

## treeView-beta

A file or structural tree. For a navigable knowledge space, actual PMD pages still carry the content.

```mermaid
treeView-beta
    pmd-project/
        pmd.json
        portable.md
        style.css
        assets/
            example-image.png
```

## railroad-abnf-beta

A grammar supplied in ABNF. Verify alternatives and repetitions against the real grammar.

```mermaid
railroad-abnf-beta
    title Page route

    route = "#" page-id *( "#" page-id ) ;
    page-id = 1*( ALPHA / DIGIT / "_" ) ;
```

## railroad-ebnf-beta

A grammar supplied in EBNF. Keep terminal/nonterminal distinctions explicit.

```mermaid
railroad-ebnf-beta
    title Query option

    query = "{{pages" option* "}}" ;
    option = name "=" value ;
    name = letter+ ;
    letter = "a" | "b" | "c" ;
```

## railroad-beta

A railroad diagram written as Mermaid’s intermediate representation. Use when that source form is supplied.

```mermaid
railroad-beta
    title Page route

    route = sequence(terminal("#"), nonterminal("id"), zeroOrMore(sequence(terminal("#"), nonterminal("id")))) ;
    id = oneOrMore(nonterminal("letter")) ;
    letter = choice(terminal("a"), terminal("b")) ;
```

## railroad-peg-beta

A parsing-expression grammar. Ordered alternatives are not interchangeable with ABNF/EBNF choices.

```mermaid
railroad-peg-beta
    title Tag filter

    Filter <- Tag ("," Tag)* ;
    Tag <- Letter+ ;
    Letter <- "a" / "b" / "c" ;
```

# Media

Images, video, audio and documents share one Markdown shape: an image-style link to a file. The reader chooses the player or viewer from the file type.

| File | Becomes |
| --- | --- |
| `.png` `.jpg` `.svg` `.webp` `.avif` `.gif` `.apng` | An image with a lightbox |
| `.mp4` `.webm` | A video player, or a silent loop |
| `.mp3` `.wav` `.opus` `.flac` | An audio player |
| `.pdf` | A page-by-page PDF viewer |
| `.csv` `.tsv` | A searchable table viewer |
| `.md` | The rendered Markdown file |
| `.ipynb` | A Jupyter notebook, with its saved results |
| `.txt` `.json` `.yaml` `.log` | A plain text viewer |
| `.geojson` `.gpx` `.kml` | A map |
| `.glb` | A 3D model to turn |
| `.excalidraw` | A drawing |
| Anything else | A download link |

{{pages parent="media" view="cards"}}

# Images and emoji

Raster and vector images, a chosen width, and emoji of both kinds.

## An image and its lightbox

:::figure A pocket field guide cover, with a caption and a name to link to {#cover}
![A pocket field guide cover](assets/sample-image.png)
:::

Click an image to open it in the lightbox. Zoom with the buttons, the mouse wheel or a two-finger pinch, and drag to move.

## Four formats, four hours

::::columns 4
![Dawn, as a JPEG](assets/ridge-dawn.jpg)
::::column
![Noon, as an AVIF](assets/ridge-noon.avif)
::::column
![Dusk, as a WebP](assets/ridge-600.webp)
::::column
![Night, as a WebP](assets/ridge-night.webp)
::::

The ridge is computed, not photographed.

## Moving images

::::columns 2
![A day over the ridge, as a GIF](assets/day.gif)
::::column
![The phases of the Moon, as an animated PNG with soft edges](assets/moon.apng)
::::

## A size for each screen

`srcset` lets the browser choose between a small file and a large one.

<img src="assets/ridge.webp" srcset="assets/ridge-600.webp 600w, assets/ridge.webp 1200w" sizes="(max-width: 700px) 100vw, 700px" alt="The ridge at dusk, mirrored in a lake" width="1200" height="675">

## A picture for the light, a picture for the dark

`<picture>` chooses by the theme of the device, whatever the reader's own.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/ridge-night.webp"><img src="assets/ridge-noon.avif" alt="The ridge, by day or by night" style="width:20rem"></picture>

## A chosen width

<img src="assets/sample-image.png" alt="The same cover at a smaller size" width="240">

Obsidian's form does the same, with one size, two, or a description: `![[sample-image.png|160]]`.

![[sample-image.png|160]] ![[ridge-dawn.jpg|300x169]] ![[ridge-night.webp|The ridge by night]]

## A vector image

![An accent palette drawn as an SVG](assets/palette.svg)

## Images side by side

::::columns 2
![The cover again](assets/sample-image.png)
::::column
![The palette again](assets/palette.svg)
::::

## Emoji

Built-in artwork :joy: :book: :sparkles: and the project's own :demo: come from the same shortcode syntax. Page titles take them too: look at the sidebar, the breadcrumb and the cards on the home page.

# Video and audio

Players for local files, with captions and a silent loop.

## A video player

![A five-second playback sample](assets/clip.webm)

## A poster and a chosen width

A still picture waits until someone presses play. This one is an MP4.

<video class="pmd-media pmd-video" controls preload="none" width="480" height="270" poster="assets/day-poster.webp" aria-label="A day over the ridge, in six seconds"><source src="assets/day.mp4" type="video/mp4"></video>

## With captions

<video class="pmd-media pmd-video" controls preload="metadata" width="640"><source src="assets/clip.webm" type="video/webm"><track kind="captions" src="assets/clip.vtt" srclang="en" label="English" default></video>

## A silent loop

![A day over the ridge, looping](assets/day.mp4 "GIF mode")

Click the loop to open it in the lightbox.

## Audio

![Three ascending tones](assets/tones.wav)

Three short ascending tones, C–E–G, over three seconds. No speech.

The same tones in three smaller formats:

::::columns 3
**MP3**

![The tones as MP3](assets/tones.mp3)
::::column
**Opus**

![The tones as Opus](assets/tones.opus)
::::column
**FLAC**

![The tones as FLAC](assets/tones.flac)
::::

# Documents and data

PDF, tables, Markdown and text files, a notebook and maps, each shown in place. [3D models](#/models) and [drawings](#/drawings) have pages of their own.

## A PDF

Five pages to turn, with the arrows or the keyboard.

![A day on the ridge, a leaflet](assets/leaflet.pdf)

Obsidian's form works for any file, `![[guide.pdf]]`:

![[guide.pdf]]

## A CSV table

![Reader surfaces, as CSV](assets/surfaces.csv)

## A long table

610 rows, to search and scroll.

![Hours of daylight in five places through 2026](assets/daylight.csv)

## The same data as TSV

![Reader surfaces, as TSV](assets/surfaces.tsv)

## The same data with semicolons

![Reader surfaces, semicolon separated](assets/surfaces-semicolon.csv "separator ;")

## A Markdown file

![An attached note](assets/note.md)

## The same file as raw text

![The note as raw text](assets/note.md "text")

## Plain text and JSON

![A plain text readme](assets/readme.txt)

![A sample project config](assets/settings.json)

![The hut, as YAML](assets/hut.yaml)

![A climb, as a log](assets/summit.log)

## A Jupyter notebook

Its text, code and saved results, a figure included. Nothing runs; to run Python, see [Code that runs](#/running).

![A year of rain](assets/rain.ipynb)

## Maps

A map file draws as it is: GeoJSON, GPX and KML alike. The [Maps](#/maps) page styles them, puts several on one map, turns one into a globe and raises another in 3D.

![A walk by the lake](assets/lake-walk.geojson)

![The ridge path, from GPX](assets/ridge-hike.gpx)

![Saturday market, from KML](assets/market.kml)

## Downloads

[Download the PDF](assets/guide.pdf "download") · [Download the CSV](assets/surfaces.csv "download")

Image syntax with the title `"download"` gives the same kind of link: ![Download the readme](assets/readme.txt "download")

A type the reader does not show is a download by itself: ![The packing list, for a word processor](assets/packing-list.docx)

# 3D models

Binary glTF files to turn, zoom and play.

## A model that moves

An orrery: the planets carry textures, and the model its own animation. Press play in its corner; drag to look around.

:::figure An orrery of a sun, two planets and a moon, not to scale {#orrery}
![An orrery](assets/orrery.glb)
:::

## Turning by itself

`"autorotate"` turns the camera around a model that has no animation.

![A cube, turning](assets/cube.glb "autorotate")

# Drawings

Excalidraw files, drawn in the colors of the theme.

## Shapes, a picture and links

A frame, hatched fills, bent and dashed arrows, freehand rain, a picture kept in the file, and two shapes that are links. The words are found by the search.

:::figure The water cycle {#water-cycle}
![The water cycle, drawn by hand](assets/water-cycle.excalidraw)
:::

## A small one

![A hand-drawn sketch](assets/sketch.excalidraw)

# Charts

A chart draws data on the page. A `chart` block holds JSON: where the data is, the kind of mark, and which column goes where. The data can be a CSV, TSV, JSON, GeoJSON or GPX file of the project, a captioned table on the same page, or rows written in the block. Point at a mark for its values. The bar above each chart shows its data as a table and saves it as a picture or a file.

## Bars side by side

Twelve months of rain at two weather stations, from one CSV file. `color` puts the stations side by side, in the palette that maps use too.

```chart
{
  "title": "Rain by month",
  "data": "assets/weather.csv",
  "mark": "bar",
  "x": "month",
  "y": { "field": "rain_mm", "label": "Rain (mm)" },
  "color": "station"
}
```

## Lines with a reference

The same file as lines. A rule marks a threshold, dashed and named in the text's color.

```chart
{
  "title": "Mean temperature",
  "data": "assets/weather.csv",
  "mark": "line",
  "x": "month",
  "y": { "field": "temp_c", "label": "Temperature (°C)" },
  "color": "station",
  "rules": [{ "y": 10, "label": "10 °C" }]
}
```

## A profile from a GPS track

A GPX file gives each track point with the distance walked and its elevation: the ridge hike of the [Maps](#/maps) page, as a profile.

```chart
{
  "title": "Ridge hike profile",
  "data": "assets/ridge-hike.gpx",
  "mark": "area",
  "x": { "field": "km", "label": "Distance (km)" },
  "y": { "field": "elevation", "label": "Elevation (m)", "zero": false }
}
```

## Counts and groups

With `"y": "count"`, bars count rows. Here the capitals of the CSV the maps use, one bar per continent, longest first.

```chart
{
  "title": "Capitals per continent",
  "data": "assets/capitals.csv",
  "mark": "bar",
  "x": "continent",
  "y": "count",
  "sort": "descending"
}
```

Each dot is one capital, spread so none hides another.

```chart
{
  "title": "Population of each capital",
  "data": "assets/capitals.csv",
  "mark": "strip",
  "x": { "field": "population_m", "label": "Population (millions)" },
  "y": "continent"
}
```

## JSON with a path

`rows` names where the list is inside a JSON file. Numbers given as `x` lay the bars down, so long names read across.

```chart
{
  "title": "Who uses what",
  "data": "assets/survey.json",
  "rows": "results.answers",
  "mark": "bar",
  "x": { "field": "people", "label": "People" },
  "y": "feature",
  "color": "use",
  "stack": true
}
```

## A table of the page

A chart can draw a captioned table of its page: `"data": "#visitors"`. The table stays readable as it is.

:::table Visitors by season {#visitors}
| Season | Hut | Lake |
| --- | --- | --- |
| Winter | 120 | 340 |
| Spring | 410 | 520 |
| Summer | 980 | 1 210 |
| Autumn | 360 | 450 |
:::

```chart
{
  "title": "Hut visitors",
  "data": "#visitors",
  "mark": "waffle",
  "x": "Season",
  "y": "Hut"
}
```

## Cells and time

A heatmap colors each cell from pale to full, here the rain by month at each station.

```chart
{
  "title": "Rain, month by month",
  "data": "assets/weather.csv",
  "mark": "heatmap",
  "x": "month",
  "y": "station",
  "color": { "field": "rain_mm", "label": "Rain (mm)" },
  "height": 160
}
```

A timeline places spans between two dates. These rows are written in the block itself.

```chart
{
  "title": "Building the hut",
  "mark": "timeline",
  "x": "start",
  "x2": "end",
  "y": "step",
  "color": "team",
  "rows": [
    { "step": "Survey", "start": "2026-03-02", "end": "2026-03-20", "team": "Design" },
    { "step": "Plans", "start": "2026-03-16", "end": "2026-04-24", "team": "Design" },
    { "step": "Foundations", "start": "2026-05-04", "end": "2026-06-05", "team": "Build" },
    { "step": "Frame and roof", "start": "2026-06-01", "end": "2026-08-14", "team": "Build" },
    { "step": "Opening", "start": "2026-09-01", "end": "2026-09-04", "team": "Hosts" }
  ]
}
```

A histogram counts the values that fall in each range.

```chart
{
  "title": "Capitals by population",
  "data": "assets/capitals.csv",
  "mark": "histogram",
  "x": { "field": "population_m", "label": "Population (millions)" },
  "bins": 12
}
```

# Page queries

A page query selects real pages by their metadata and draws the result. Every view below is one line of source and updates when the pages change.

## List

{{pages tag="gallery" limit="5" view="list"}}

## Cards

{{pages tag="gallery" limit="6" view="cards"}}

## Table

{{pages tag="gallery" sort="title" limit="6" view="table"}}

## Timeline

{{pages tag="gallery" sort="updated" limit="6" view="timeline"}}

## Graph

{{pages tag="gallery" view="graph"}}

## Other filters

The children of one page:

{{pages parent="diagrams" sort="title" view="list"}}

The steps of a journey:

{{pages journey="look-and-feel-tour" view="list"}}

Pages that mention a word, without this one:

{{pages text="lightbox" current="false" limit="4" view="list"}}

An empty result with a message of your own:

{{pages tag="no-such-tag" empty="No page has that tag."}}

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

# Footnotes, citations and glossary terms

Three kinds of note, each revealed in place: hover or focus them.

## A page-local footnote

The reader keeps small asides beside the sentence that needs them.[^notes-aside]

[^notes-aside]: This footnote belongs only to this page and appears in a popover.

A short note can also be written where it belongs, as Obsidian does.^[An inline footnote: numbered and shown like the others.]

## A citation

Good graphics respect their readers' attention.[@tufte-2001] Typography asks for the same discipline.[@bringhurst-2004] Two authors are joined by an ampersand,[@kernighan-ritchie-1988] and three or more become "et al."[@abelson-1996]

The sources are entries on the [References page](#/demo_references), and the pocket guide is cited the same way, under a label of its own.[@demo-guide] This project cites by author and year; one line at the top of that page switches every label to a number, and an entry can carry any label it likes.

One sentence can call on two sources,[@tufte-2001][@bringhurst-2004] and a footnote can cite one.[^notes-source] The entry on the References page then links back to each place that cites it.

[^notes-source]: Both notes and sources can stand together, as here.[@kernighan-ritchie-1988]

## Glossary terms

Terms defined on the glossary page show their definition on hover. This paragraph uses a **bundle**, a **simple folder**, a **journey**, a **page query** and a **transclusion**, and it mentions the **table of contents** and the **page graph**.

# Transclusion

Write once, include elsewhere. The block below lives on another page and is shown here with its source named.

![[transclusion_source#A reusable block]]

A whole page can be included too, named by its ID or by its title. This one includes another in its turn:

![[A reusable source]]

# Presentation

The reader turns the sections of a page into slides. Press **Present**, then use the arrow keys, Page Up and Page Down, or the slide controls. <kbd>Esc</kbd> returns to the article, and so does the browser's Back button, which is handy on a phone. The address names the slide, so a link to it opens the presentation there. [Slides between rules](#/slides_rules) splits its page another way.

## 01 · One idea per slide

**A slide is a section.** Everything a page can hold fits on one: text, columns, media, diagrams and tables.

- [?] Try the arrow keys
- [?] Try fullscreen

## 02 · Side by side

::::columns 2
### Write
Ordinary Markdown, as in any page.
::::column
### Present
The same page, one section at a time.
::::

## 03 · A diagram

```mermaid
flowchart LR
  Page[A page] --> Sections[Sections] --> Slides[Slides]
```

## 04 · A table

| Split at | Slides are |
| --- | --- |
| `h1` | Top-level sections |
| `h2` | This page's choice |
| `h3` | The finest split |
| `---` | Everything between rules |

# HTML and embedded pages

Plain HTML is kept exactly as written. It is trusted content, so write only what you have reviewed.

## Styled with the reader's own variables

<div style="padding:1rem;border:1px solid var(--color-main-25percent-contrast);border-radius:var(--r-md);background:var(--color-accent-25percent)">A block colored with the reader's accent ramp, so it follows the theme.</div>

## Semantic elements

<figure>
<img src="assets/sample-image.png" alt="The pocket guide cover" width="160">
<figcaption>A figure with a caption.</figcaption>
</figure>

<dl>
<dt>Term</dt>
<dd>A definition list, in plain HTML.</dd>
<dt><abbr title="portable.md">pmd</abbr></dt>
<dd>An abbreviation with its expansion on hover.</dd>
</dl>

## Small elements

A drawing written in the page, <svg viewBox="0 0 24 24" width="24" height="24" role="img" aria-label="A star" style="vertical-align:middle"><path fill="var(--color-accent)" d="m12 2 3 7 7 .6-5.300 4.700 1.700 7.200L12 17.500 5.600 21.500l1.700-7.200L2 9.600 9 9z"/></svg>, a ruby gloss, <ruby>山<rt>yama</rt></ruby>, an <ins>insertion</ins> and a <del>deletion</del>, a <small>small print</small>, a quotation, <q>like this</q>, a time, <time datetime="2026-12-29">29 December 2026</time>, a measure, <meter min="0" max="10" value="7">7 of 10</meter>, and a control, <button type="button">a button</button>.

## An embedded page

<iframe src="assets/embed.html" title="A local HTML page" width="640" height="320" loading="lazy"></iframe>

Remote embeds, such as a video from another site, need the network and the other site's permission. This one is a local file and works offline.

## A video from another site

<iframe src="https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ" title="Big Buck Bunny, a short film by the Blender Foundation" width="640" height="360" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

This is the one remote embed in the project: a privacy-enhanced YouTube player. Offline the frame stays empty; [watch it on YouTube](https://www.youtube.com/watch?v=aqz-KE-bpKQ) instead. Pages can also run scripts: see [Scripts and the Power API](#/power).

# Scripts and the Power API

A script on a page can change how the reader behaves. These are five of the six calls of `window.PMD`, one button each; the sixth, `present`, is the page's own **Present** option, shown on [Presentation](#/presentation). Nothing here is saved.

<div class="demo-power">
<button type="button" data-power="render">renderMarkdown</button>
<button type="button" data-power="float">floatContent</button>
<button type="button" data-power="fill">fillContent</button>
<button type="button" data-power="lens">lens</button>
<button type="button" data-power="virtual">addVirtualPage</button>
</div>

<p class="demo-power-status" role="status">Choose a call.</p>

## A string, rendered

<div id="power-render" class="demo-power-box">The generated Markdown will replace this text.</div>

## A card that floats

<div id="power-card" class="demo-power-box">
<strong>A movable card</strong>
<p>Drag its header, resize its corner, then close it: it returns here.</p>
</div>

## A stage that fills the page

<div id="power-stage" class="demo-power-box">
<strong>A takeover</strong>
<p>This could be an iframe, a canvas, a dashboard or a map. Press <kbd>Esc</kbd> or the close button to leave.</p>
</div>

## A lens, a virtual page and slides

The lens keeps only the pages tagged `visual` in the sidebar, search and graph. The virtual page appears under this one in the sidebar, and the slides turn the sections of this page into a deck.

<script>
(() => {
  const root = document.querySelector('#content .demo-power')
  const status = document.querySelector('#content .demo-power-status')
  if (!root || !status || !window.PMD) return
  const say = text => { status.textContent = text }
  const button = name => root.querySelector('[data-power="' + name + '"]')
  const stops = {}
  const calls = {
    render() {
      const markdown = '**Rendered** by the same pipeline as the page: inline math $x^2+y^2=r^2$, and a live query.\n\n' + '{{pages parent="content" sort="title" limit="3" view="cards"}}'
      PMD.renderMarkdown(markdown, { target: '#power-render' }).then(() => say('renderMarkdown: the string went through the page renderer.'))
    },
    float() {
      stops.float?.()
      stops.float = PMD.floatContent('#power-card', { anchor: button('float'), title: 'A floating card' })
      say('floatContent: close the panel to put the card back.')
    },
    fill() {
      stops.fill?.()
      stops.fill = PMD.fillContent('#power-stage', { closeButton: true })
      say('fillContent: Esc or the close button returns the page.')
    },
    lens() {
      if (stops.lens) { stops.lens(); stops.lens = null; say('lens: every page is back.'); return }
      stops.lens = PMD.lens('tag="visual" sort="title"')
      say('lens: the sidebar, search and graph show only the visual pages. Press again to restore.')
    },
    virtual() {
      if (stops.virtual) { stops.virtual(); stops.virtual = null; say('addVirtualPage: removed.'); return }
      stops.virtual = PMD.addVirtualPage({ id: 'demo_virtual', title: 'A page made by a script', parent: 'power', markdown: '# A page made by a script\n\nIt lives in this browser tab only: reload and it is gone.' })
      say('addVirtualPage: look under this page in the sidebar. Press again to remove it.')
    }
  }
  root.addEventListener('click', event => {
    const target = event.target.closest('[data-power]')
    if (target && calls[target.dataset.power]) calls[target.dataset.power]()
  })
})()
</script>

# Captions and cross-references

A caption gives any item a number that follows from where it stands, and a link with no text names it.

:::figure The accent palette, drawn as an SVG and named for links {#palette}
![An accent palette drawn as an SVG](assets/palette.svg)
:::

:::table The three kinds of caption {#kinds}
| Kind | Label | Sits |
| --- | --- | --- |
| figure | Figure | below the item |
| table | Table | above it |
| equation | (1) | beside the formula |
:::

:::equation {#pythagoras}
$$
a^2 + b^2 = c^2
$$
:::

:::figure A local page, set apart as a figure {#sandbox}
<iframe src="assets/embed.html" title="A page set apart as a figure" width="420" height="120"></iframe>
:::

:::figure A diagram with a caption {#flow}
```mermaid
flowchart LR
  Label["{#flow}"] --> Number[Figure number] --> Link["An empty link"]
```
:::

:::figure Rain at two stations {#rain}
```chart
{
  "data": "assets/weather.csv",
  "mark": "line",
  "x": "month",
  "y": { "field": "rain_mm", "label": "Rain (mm)" },
  "color": "station",
  "height": 200
}
```
:::

:::figure A map with a caption {#walk}
```map
{ "base": "none", "legend": false, "layers": [{ "file": "assets/lake-walk.geojson", "color": "#e8833a", "label": "{name}" }] }
```
:::

:::figure Three lines of code, captioned like any figure {#listing}
```python
def number(items):
    for place, item in enumerate(items, start=1):
        yield f"Figure {place}. {item}"
```
:::

:::figure A caption can hold *emphasis*, $x^2$ and [a link](#/images) {#loop}
![A day over the ridge, looping](assets/day.mp4 "GIF mode")
:::

## Links that name their target

On this page: [](#palette), [](#kinds), [](#pythagoras), [](#sandbox), [](#flow), [](#rain), [](#walk), [](#listing) and [](#loop). On others: the cover in [](#/images#cover), the table in [](#/layout#alignment) and the formula in [](#/math#quadratic). A page link works the same way: [](#/math).

Obsidian's wiki links may name a page by its title and a heading by its text, in any case: [[math]] and [[Math#Matrices, sums and cases]] lead to the same places as their addresses.

Every caption of the project is also listed on one page: [all figures, tables and equations](#/figures).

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

![The same ramp, drawn as an SVG image](assets/palette.svg)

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

# Table of contents

The utility panel lists the headings of the page you are reading, nested by level. The entry for the section on screen is highlighted as you scroll, and a click jumps to a heading.

## Levels

Every heading from level one to level six appears, indented under the nearest heading above it.

### A third-level heading

Third-level headings nest under their second-level parent.

#### A fourth-level heading

And fourth-level headings under that.

##### A fifth-level heading

The outline keeps going.

###### A sixth-level heading

Six is the deepest level. [Jump back to the top of the page](#/toc).

## Skipped levels

A page does not have to descend one level at a time.

#### Straight from level two to level four

The outline needs no empty wrapper for the skipped level.

## Why headings matter

Headings feed the table of contents, the sections shown in search results and the links you can copy. Hover a heading and use its link icon to copy an address that opens the page at that point.

## A long section

A table of contents earns its place on a long page. This section and the ones below are here to give the page enough length to scroll, so the highlighted entry has somewhere to go.

Readers rarely read a long page top to bottom. They scan headings, jump to the part they need, and come back. A good outline is therefore a promise: the headings say what is under them, in the order a reader would look for it.

## Another long section

Keep headings short and specific. "Skipped levels" tells a reader more than "More details", and it survives being read out of context in a search result.

When a section grows past a screen, split it with a lower-level heading rather than a longer title. The outline then shows the shape of the argument as well as its parts.

## A last section

The panel also works on a phone, where it sits behind the utility panel button and closes itself after a jump.

## Notes on this page

These headings are the exhibit: three levels of nesting, a skipped level, and enough sections to scroll.

# Tree shapes

The tree in the sidebar is the project's hierarchy. Each page names its parent, and the order of the bundle sets the order of siblings. This project gives it three shapes.

| Shape | Where to look |
| --- | --- |
| **Wide**: many siblings | [Content](#/content) has seventeen children |
| **Nested**: groups inside groups | Diagrams, Media and Transclusion each hold their own pages |
| **Deep**: a long chain | [Seven levels down](#/depth7) |

Levels one to six of the chain are **simple folders**: navigation-only nodes with no page of their own. They appear in the tree, the breadcrumbs and the graph, and a link to one points at its children.

**Try:** fold and unfold a branch with the arrow beside its title, click a parent's title to open it, then follow the deep chain and watch the breadcrumbs grow.

# Page graph

The graph draws the relationships between pages: hierarchy, tags, journeys and links. It changes whenever the project changes shape, which is why this demo has so many shapes.

## Open it

Use the graph in the utility panel, or press <kbd>G</kbd> for the fullscreen graph. Drag a node, pan and zoom, then open a page from it. None of that rewrites the Markdown.

## What you are looking at

| You see | Because |
| --- | --- |
| A grey outlined node | A [simple folder](#/tree) |
| A node tinted with the accent color | A page with nothing below it |
| A diamond labeled `#gallery (14)` | A tag shared by more than five pages becomes a hub; click it to open the tag's page |
| Lines between the pages tagged `visual` | A tag with five pages or fewer links them directly; rest the pointer on one to see the tags |
| Dashed gray lines when you hover a page | Markdown links between pages |
| Directed lines | The steps of a journey |
| A house, an **a** and an arrow | The Home, [Glossary](#/demo_glossary) and [References](#/demo_references) pages |

## Fullscreen controls

Under **Graph display** in the fullscreen view:

- **Expand all** opens every folded branch.
- **2D** arranges the whole graph as a fern, so the size of every branch is visible at a glance. It is flat: drag to pan it like a map. The small graph follows.
- **GPU / CPU** chooses where the layout is computed.
- The slider beside **Page names** enlarges the names from 100% to 200%.
- The checkboxes show or hide tag links, Markdown page links and journey links.

## Smaller graphs inside a page

A page query can draw a graph of just the pages it selects. This one shows the pages of the Content tour:

{{pages journey="content-tour" view="graph"}}

And this one the children of Content:

{{pages parent="content" view="graph"}}

# Reading surface

Everything a visitor can change without touching the project. None of it is saved in the Markdown.

| Control | What it does |
| --- | --- |
| <kbd>T</kbd> | Cycles the theme |
| The reading-width button or <kbd>F</kbd> | Switches between page width and full width on wide screens |
| <kbd>A</kbd> or <kbd>Q</kbd> | Shows or hides the sidebar |
| <kbd>D</kbd> | Shows or hides the utility panel, with the graph and the table of contents |
| <kbd>W</kbd> or <kbd>Z</kbd> | Shows or hides the header with the breadcrumbs |
| <kbd>G</kbd> | Opens the fullscreen graph |
| <kbd>Ctrl</kbd>/<kbd>Cmd</kbd>+<kbd>K</kbd>, <kbd>/</kbd> or <kbd>S</kbd> | Focuses the search |
| <kbd>?</kbd> | Lists every shortcut |
| <kbd>Esc</kbd> | Closes panels and overlays |

## Floating previews

Click the eye beside a link such as [Page graph](#/graph) to preview the page beside the one you are reading. Pin the preview to keep it, move and resize it, follow a link inside it, and open a pop-out note where one is offered. Glossary terms such as **page query**, citations such as the pocket guide[@demo-guide] and footnote markers need no click: hover or focus them to read their note.

> [!NOTE]
> **On a phone** the eye is not shown, so a link cannot be previewed there: follow it instead.

## Search, breadcrumbs and paper

The search looks through titles, text, tags and the words of drawings: try a word you read in [one](#/drawings). A result opens its page with the words marked. In the breadcrumbs, rest on a page for its siblings, or on the arrow after the last one for the pages below it. Drag the edge of the sidebar to make it wider.

The printer beside the table of contents opens [the print page](#/print): this page, a branch or the whole project, with a cover, contents, page numbers and footnotes on the sheet that calls them.

## Images and the lightbox

Click any image, GIF-mode loop or Canvas card to open it in the lightbox, and zoom and drag inside it. See [Images and emoji](#/images).

## Tags and related pages

A tag written in the text, such as #gallery or #visual, links to the page that lists every page carrying it: hover or focus it for the list, or click for [the tag's own page](#/tag/interactive). Under a tagged page, **See also** ranks the pages that share its tags and shows which ones, with the tags counted once there are more than two.

## Journeys

When a page belongs to a journey, its footer offers to follow the path. **From this page** and **From the start** choose where to begin, and **Leave journey** returns to ordinary navigation. Try the [Look and feel tour](#/journey/look-and-feel-tour), or the [Reading tour](#/journey/reading-tour), whose middle step is [a long page](#/long_read) that shows the bar filling.

## Slides

A page with a presentation setting offers **Present**. See [Presentation](#/presentation).

## On a phone

Swipe right for the sidebar and left for the utility panel, then swipe back to close. Wide tables, code blocks, the graph, the breadcrumbs and the image view keep their own drags.

The eye of a floating preview and the reading-width button need a screen wider than 1,000 px, so a phone does not show them; the keys listed above need a keyboard.

# A long read

One page with a great deal to read, so that the journey bar, the table of contents and the heading links have something to follow.

## Why this page is long

The [Reading tour](#/journey/reading-tour) has three steps, and this is the middle one. Most pages here fit on a screen or two, which is not enough to see what a journey does while you read. This one runs on for a long time, with many headings, so that every part of the reader that keeps track of your place has room to show it.

Scroll slowly. Along the foot of the window, the journey bar fills as you go, and its track carries a tick for every heading of this page. Beside the text, the table of contents marks the heading you are under.

## The bar at the foot of the window

The bar names the journey and the step you are on, and counts the pages of it that you have visited. Its track has a tick for every page and every heading of the tour, so a page with many headings shows many ticks. Previous and next buttons lead to the neighbouring steps, and the cross leaves the journey. While a journey is active, the sibling links and the **See also** list at the end of a page make way for it, because a journey has its own order.

The fill follows the scroll position. Each page takes a stretch of the track as long as the page is: pages are weighted by their length, so this long page takes up most of the Reading tour, and the short pages on either side a small stretch each. The ticks turn to “read” as the fill passes them.

### What counts as read

The bar follows where you are, not the clock. Skim to the foot of the page and the fill reaches the end of that step; scroll back up and it follows you back. The pages you have opened are remembered in this browser, which is how the bar counts them.

### Leaving and returning

The cross leaves the journey and puts the ordinary navigation back; the page you are on stays where it is. Opening a page of a tour offers the tour again, from that page or from the start.

## The table of contents follows you

On a wide window, the table of contents lists the headings of the page in the utility panel. The one you are under is marked, and it changes as you scroll. Click any entry to jump to it; the address of the page gains that heading, so the position can be shared or bookmarked.

On a phone the utility panel opens with a swipe to the left. It is the quickest way to cross a page like this one, and the clearest picture of its shape: sections, with subsections inside some of them.

## Headings are signposts

A long page is easier to cross when its headings tell the reader what each part is for. A good heading names the question the section answers, or the thing it describes, in a few words. It does not need a verb, and it never needs to repeat the page title.

The levels should say how the parts relate. A second-level heading opens a section of its own; a third-level heading belongs to the section above it. Skipping a level, from a second straight to a fourth, leaves a hole in the table of contents.

### Short, then specific

Put the shortest accurate words first, and add detail only where two headings would otherwise look alike. “Options” and “Options for tables” can sit on one page; “More about the options you can set” cannot be scanned.

### One idea for each section

When a section begins to answer two questions, split it. Two small sections cost two lines in the table of contents and two ticks on the journey bar, and each gets its own link that others can follow.

## Paragraphs that can be skimmed

Most readers skim before they read. The first sentence of a paragraph should carry its point, and the rest should support it. A reader who stops after the first line has still learned something; one who goes on finds the evidence.

Keep paragraphs to a few sentences. A screen full of unbroken text asks for effort before it has earned any, and on a phone it fills the whole window. White space between paragraphs is not waste: it is where the eye rests.

## Lists, tables and quotations

A list suits items that stand side by side and could be reordered without harm. A numbered list suits steps that happen in order. A table suits facts that have two dimensions, such as an option, its default and its effect.

A quotation is for words that someone else wrote, with the source beside them. Setting a plain remark as a quotation only makes it look more important than it is.

## Links that explain themselves

A link should say where it goes before it is followed. “See the [table of contents](#/toc)” tells the reader what they will find; “click here” tells them nothing, and a screen reader that lists the links of a page reads out a column of identical words.

Link to the page that answers the question, not to the front door of the topic. The floating preview, offered beside each link on a wide screen, lets a reader look before leaving, which makes a precise link even more useful.

## Code, formulas and figures

Show code in a block of its own, with its language named, so that it is highlighted and can be copied in one click. Keep the lines short enough to read without scrolling sideways, and say what the code does in the sentence before it.

A figure belongs next to the paragraph that refers to it, with a caption that says what to notice. A figure that needs a page of explanation is the wrong figure.

### Numbers and captions

Where a project numbers its headings, figure and table captions take the number of their page, so a reference such as “Figure 2.1” never has to be corrected by hand when pages move.

## Reading width

A line of text is easiest to read when it holds roughly sixty to eighty characters. On a wide screen the reader keeps its article column narrower than the window, and the width button offers the full window for the tables and diagrams that need it. On a phone, the column is the screen.

## Reading in the dark

The <kbd>T</kbd> key switches between the light and the dark theme without leaving the page. A page written well for one reads well in the other, because it names its colors by role rather than by value: the ink, the paper, the accent.

## Plain words

Short, common words travel further than long, rare ones. “Use” does the work of “utilize”, and “show” the work of “demonstrate”. A reader in a second language, or in a hurry, or on a small screen, will thank you for each one.

Keep one word for one thing. If the page says “journey” in one paragraph and “path” in the next, the reader will wonder whether they are different. Pick the term, and let the [glossary](#/demo_glossary) carry its definition.

### Terms the reader may not know

Define a term where it first appears, in a clause, rather than sending the reader away: “a bundle, the single file that holds every page”. A term that is used on many pages deserves a glossary entry, so that hovering it shows the definition without a click.

### Names that stay put

A page title can change at any time, but the identity of a page is its ID. Links follow the ID, so a title can be improved without breaking anything that points to it.

## Examples earn their place

An example is worth a paragraph of explanation, when it is the right one. Pick the smallest case that shows the point, and say what to look at before the reader sees it. If the example is long, put the explanation after a short version and the long version below.

Real examples beat invented ones. A sentence taken from the project itself has details the reader can check; “foo” and “bar” have none, and teach only the shape.

## One page for each question

A page answers one question well, or a small family of questions that belong together. When it starts to answer a second, unrelated question, the second belongs on a page of its own, under the same parent, where the tree, the graph and the search can find it.

The test is simple: could someone arrive at this section from a link and want only this? If so, it is a page.

### When a page has grown too long

A long page is fine when its parts depend on each other, as in a tutorial, a chapter or a specification. It is a problem when its parts are independent: then it is a folder in disguise. Move the independent parts into child pages, and leave the parent with a short introduction and a list of its children.

### Keeping the links alive

When a section moves to a page of its own, leave a line behind that links to it. Readers who arrive from an old link find the new place in one click.

## Tone

Write the way you would explain it across a table. Address the reader as “you”, use “we” only for what the authors really did together, and keep the passive voice for when the actor does not matter. A warm, direct tone is easier to follow than a formal one, and it is easier to translate.

Avoid hedges that say nothing: “basically”, “simply”, “just”. If a step is simple, the reader will see it; if it is not, the word makes them feel slow.

## Evidence and sources

A claim that can be checked should say where. A source named in the text, or a link to it, lets the reader judge for themselves, and lets the author find out later whether the claim still holds.

Where a project keeps a list of references, a short citation in the text shows the full entry when it is hovered. That keeps the paragraph readable and the source one click away.

## Dates and revisions

A page that records when it was last changed tells the reader how far to trust it. The line at the foot of this page shows its date; a short note beside the date can say what changed, which is kinder than leaving the reader to compare two versions.

Change a long page in small steps. Keep its headings stable, because each heading is also a link that others may have saved, and a renamed heading breaks that link without anyone noticing.

## Pictures, and their words

An image carries meaning that the text does not, so it needs words of its own: a description for the reader who cannot see it, and a caption for the reader who can. The description says what the image shows; the caption says why it is there.

Do not put text inside an image if it can be text on the page. Text in the page can be searched, copied, resized, translated and read aloud; text in a picture can be none of these.

## Color and contrast

Color should never be the only way to tell two things apart. A chart that distinguishes its lines by hue alone is unreadable for a good many readers, and for everyone on a bright screen at noon. Add a label, a shape or a pattern.

Check the contrast between text and its background in both themes. Light gray on white and dark gray on black both pass for design until someone has to read a paragraph of it.

## For the reader who comes back

Many readers return to a long page for one thing: a command, a number, a definition. They will scan the headings first, so make those the index of the page. Keep the thing they came for under a heading that names it exactly.

A table near the top that lists the main points, each linked to its section, is a cheap and reliable index. The table of contents does the same thing automatically, without an author keeping it in step.

## A short checklist

Before publishing a long page, read only its headings, top to bottom. Do they tell the story of the page? Then read only the first sentence of every paragraph. Does the argument survive? Last, look at the page in the other theme and on a narrow screen.

If all three pass, the page is ready. If one does not, the fix is usually at the level of the headings, not the sentences.

## When the page ends

A long page should end on something: a summary, a next step, or the link to what comes after. In a journey, the next step is already waiting in the bar.

The last step of this tour is the [table of contents](#/toc): the very list that has followed you down this page.

# Per-page options

A few lines in a page's header change how that page behaves. This project uses each one somewhere.

| Header | Effect | See it here |
| --- | --- | --- |
| `kind: "folder"` | A navigation-only folder with no body | [The deep chain](#/tree) |
| `kind: "glossary"`, `kind: "references"` | Shared terms and sources, with their own graph symbols | [Glossary](#/demo_glossary), [References](#/demo_references) |
| `kind: "figures"`, `kind: "journal"` | An introduction above the list of figures; dated entries with a calendar | In other projects |
| `aliases: ["addresses"]` | A former ID that still leads to the page | [Links and addresses](#/addresses) |
| `presentation: "h2"` | Offers **Present**, which turns sections into slides (split at `h1`, `h2`, `h3` or `---`) | [Presentation](#/presentation), [Slides between rules](#/slides_rules) |
| `headingNumbers: "1.1 {title}"` | Numbers this page's headings, whatever the project does | This page |
| `showUpdated: false` | Hides the "Last updated" line | Every hub page |
| `updated: {"date":"…","note":"…"}` | Shows the date and a short note | Under the title of this page |
| `seoTitle`, `description`, `image`, `imageAlt` | The page's own title, text and picture for search engines and shared links | The home page |
| `noindex: true` | Asks search engines to skip the page | [Everything, back to back](#/stress) |
| `title: ":book: Name"` | Draws an emoji in the sidebar, the breadcrumb, search and links | [Content](#/content) and [Look and navigation](#/look) |
| `tags: ["…"]` | Group pages for queries, the graph and **See also** | The gallery pages |

The three tours are not in any header: journeys are listed in the project's `pmd.json`, each an ID, a title and its pages in order.

## A header, as source

````md
<!--\pmd
id: "example"
title: "An example page"
parent: "home"
tags: ["gallery","visual"]
updated: {"date":"2026-10-05","note":"Added the example"}
-->
# An example page
````

<!-- stress:end -->
