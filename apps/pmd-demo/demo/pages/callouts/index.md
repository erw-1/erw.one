---
title: "Callouts and spoilers"
url: "https://erw.one/apps/pmd-demo/demo/pages/callouts/"
updated: "2026-12-29"
lang: "en"
---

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
