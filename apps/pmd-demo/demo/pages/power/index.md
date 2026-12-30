---
title: "Scripts and the Power API"
url: "https://erw.one/apps/pmd-demo/demo/pages/power/"
updated: "2026-10-14"
lang: "en"
---

# Scripts and the Power API

A script on a page can change how the reader behaves. These are five of the six calls of `window.PMD`, one button each; the sixth, `present`, is the page's own **Present** option, shown on [Presentation](../../pages/presentation/index.md). Nothing here is saved.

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
