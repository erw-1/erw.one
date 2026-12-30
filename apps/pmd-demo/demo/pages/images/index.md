---
title: "Images and emoji"
url: "https://erw.one/apps/pmd-demo/demo/pages/images/"
updated: "2026-12-29"
lang: "en"
---

# Images and emoji

Raster and vector images, a chosen width, and emoji of both kinds.

## An image and its lightbox

:::figure A pocket field guide cover, with a caption and a name to link to {#cover}
![A pocket field guide cover](../../assets/sample-image.png)
:::

Click an image to open it in the lightbox. Zoom with the buttons, the mouse wheel or a two-finger pinch, and drag to move.

## Four formats, four hours

::::columns 4
![Dawn, as a JPEG](../../assets/ridge-dawn.jpg)
::::column
![Noon, as an AVIF](../../assets/ridge-noon.avif)
::::column
![Dusk, as a WebP](../../assets/ridge-600.webp)
::::column
![Night, as a WebP](../../assets/ridge-night.webp)
::::

The ridge is computed, not photographed.

## Moving images

::::columns 2
![A day over the ridge, as a GIF](../../assets/day.gif)
::::column
![The phases of the Moon, as an animated PNG with soft edges](../../assets/moon.apng)
::::

## A size for each screen

`srcset` lets the browser choose between a small file and a large one.

<img src="../../assets/ridge.webp" srcset="../../assets/ridge-600.webp 600w, ../../assets/ridge.webp 1200w" sizes="(max-width: 700px) 100vw, 700px" alt="The ridge at dusk, mirrored in a lake" width="1200" height="675">

## A picture for the light, a picture for the dark

`<picture>` chooses by the theme of the device, whatever the reader's own.

<picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/ridge-night.webp"><img src="../../assets/ridge-noon.avif" alt="The ridge, by day or by night" style="width:20rem"></picture>

## A chosen width

<img src="../../assets/sample-image.png" alt="The same cover at a smaller size" width="240">

Obsidian's form does the same, with one size, two, or a description: `![[sample-image.png|160]]`.

<img src="../../assets/sample-image.png" alt="" width="160"> <img src="../../assets/ridge-dawn.jpg" alt="" width="300" height="169"> ![The ridge by night](../../assets/ridge-night.webp)

## A vector image

![An accent palette drawn as an SVG](../../assets/palette.svg)

## Images side by side

::::columns 2
![The cover again](../../assets/sample-image.png)
::::column
![The palette again](../../assets/palette.svg)
::::

## Emoji

Built-in artwork :joy: :book: :sparkles: and the project's own :demo: come from the same shortcode syntax. Page titles take them too: look at the sidebar, the breadcrumb and the cards on the home page.
