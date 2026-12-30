# worked recipes

five scenes built from the parts in `anatomy.md`. all canvases are transparent; the host surface shows through. the complete files are in `examples/`.

## 1. macbook desktop with a mac mini

`examples/desk-macbook-mac-mini.svg`, viewbox `0 0 711.2 369.7`. wide banner slot.

- desk line at y 322, soft contact ellipse under the whole setup.
- macbook: screen shell `x=112 y=34 w=372 h=246 rx=12`, inset screen, camera dot, base trapezoid `M92 280 H504 L526 308 H70 Z`, trackpad, thin white top edge.
- screen ui: blue toolbar with three window dots, two text rules, four bar columns (one orange), a white chart card with a navy line chart and an orange node.
- mac mini: `x=512 y=244 w=126 h=70 rx=10`, white top strip, dark dot on the face, dark port strip below.
- keep this recipe for a banner that needs a single calm workstation.

## 2. external monitor and macbook dashboards

`examples/monitor-and-macbook.svg`, viewbox `0 0 400 400`. square card slot.

- ambient: two low-opacity circles and a dot grid at 12 percent.
- external monitor on the left: shell `x=36 y=66 w=168 h=126 rx=9`, screen with a toolbar, a bar group, and a yellow line chart; stand rect plus foot trapezoid.
- macbook on the right: shell `x=206 y=88 w=164 h=132 rx=9`, screen with two cards, a chart and an orange accent block; base trapezoid and trackpad.
- foreground: keyboard with a two-row key grid, trackpad, orange coffee cup with white rim and handle, short cable curve.
- the two screens tell a story: the monitor shows aggregate data, the laptop shows the working dashboard.

## 3. imac studio with mac mini

`examples/studio-imac-mac-mini.svg`, viewbox `0 0 400 400`. square card slot.

- imac: shell `x=52 y=42 w=296 h=196 rx=12`, inset screen, toolbar, a translucent design-tool side panel on the left, and a white canvas on the right with a blue circle, a navy mountain path, an orange block and a yellow dot.
- chin strip, stand, wide foot, camera dot.
- mac mini at `x=286 y=268`, keyboard and trackpad in front, rotated yellow sticky note with three rules, small mouse arc.
- this one reads as a design studio rather than an analytics dashboard.

## 4. laptop, tablet and phone trio

`examples/device-trio.svg`, viewbox `0 0 400 400`. square card slot.

- laptop behind at `x=196 y=72`, tablet center at `x=96 y=136`, phone in front at `x=36 y=196`. overlapping devices create depth without perspective tricks.
- each screen has its own ui: laptop a line chart and cards, tablet a bar group and an orange block, phone a chart card, text rules and an orange button block.
- floating accents: short navy rules, a solid orange dot, a yellow dot, and a three-dot light blue group.
- best for product, platform, and app stories.

## 5. typographic headline svg with animation hooks

`examples/headline-typography.svg`, viewbox `0 0 1529.7 513.8`. hero headline slot.

- replace vectorized letter paths with `<text>` carrying the original ids so the host css reveal animation still targets them.
- use `textLength` and `lengthAdjust="spacingAndGlyphs"` to force the words into the original viewbox.
- one outlined line (`fill="none" stroke="#FFFFFF" stroke-width="2.2"`) and one solid line (`fill="#FFFFFF"`) reproduce the original outline-plus-fill hierarchy.
- a rotated `<text>` element replaces the small vertical label; keep the original colored arrow paths with their ids (`#OrangeArrow`, `#BlueArrow`, `#YellowArrow`) so their staggered transitions fire.
- no `<style>` block, no clip paths, no font files.

## adapting a recipe to a new host

1. read the host element's viewbox, class, id, and css sizing rules; keep them.
2. pick the recipe with the matching aspect ratio.
3. swap the palette to the host tokens. keep the two-stop gradients for metal and screens only.
4. keep the transparent canvas. if the host card is dark, lighten the metal and white ui elements rather than adding a background rect.
5. confirm the screen ui stays legible at the rendered size, then run `scripts/check-svg.mjs`.
