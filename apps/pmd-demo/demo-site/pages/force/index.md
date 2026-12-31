---
title: "d3-force-3d"
url: "https://erw.one/apps/pmd-demo/demo-site/pages/force/"
updated: "2026-12-29"
lang: "en"
---

# d3-force-3d

d3-force-3d arranges the page graph.

| License | First file, compressed | Home |
| --- | --- | --- |
| MIT | 3 KB | [github.com/vasturiano/d3-force-3d](https://github.com/vasturiano/d3-force-3d) |

## What it does here

The graph of pages has no given shape. Each page pushes the others away, each link pulls two pages together, and after a few hundred small steps the drawing settles. In [the graph](../../index.md) of this site, the four groups drift apart by themselves.

It weighs three kilobytes: the smallest library here moves the most.

## On the graphics card

Where the browser has WebGPU, [d3-force-3d-webgpu](https://github.com/erw-1/d3-force-3d-webgpu) takes over. It is the same library, by the author of portable.md, with its forces computed on the graphics card: thousands of pages settle without holding up the one being read. In the graph's full screen, a switch goes from one to the other.
