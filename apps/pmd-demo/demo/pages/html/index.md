---
title: "HTML and embedded pages"
url: "https://erw.one/apps/pmd-demo/demo/pages/html/"
updated: "2026-12-29"
lang: "en"
---

# HTML and embedded pages

Plain HTML is kept exactly as written. It is trusted content, so write only what you have reviewed.

## Styled with the reader's own variables

<div style="padding:1rem;border:1px solid var(--color-main-25percent-contrast);border-radius:var(--r-md);background:var(--color-accent-25percent)">A block colored with the reader's accent ramp, so it follows the theme.</div>

## Semantic elements

<figure>
<img src="../../assets/sample-image.png" alt="The pocket guide cover" width="160">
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

<iframe src="../../assets/embed.html" title="A local HTML page" width="640" height="320" loading="lazy"></iframe>

Remote embeds, such as a video from another site, need the network and the other site's permission. This one is a local file and works offline.

## A video from another site

<iframe src="https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ" title="Big Buck Bunny, a short film by the Blender Foundation" width="640" height="360" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

This is the one remote embed in the project: a privacy-enhanced YouTube player. Offline the frame stays empty; [watch it on YouTube](https://www.youtube.com/watch?v=aqz-KE-bpKQ) instead. Pages can also run scripts: see [Scripts and the Power API](../../pages/power/index.md).
