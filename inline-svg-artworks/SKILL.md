---
name: inline-svg-artworks
description: create artful inline svg illustrations, especially crafted flat device and desk artworks (macbooks, imacs, monitors, mac minis, tablets, phones, dashboards) embedded directly in html. use when replacing photos, stock images, or generic gradient art in hero sections, feature cards, sliders, and empty states with hand-built vector artwork that matches a design system.
---

![skill preview](./screenshot.webp)

# inline svg artworks

an inline svg artwork is a hand-built vector illustration written into the html itself, not an `<img>` pointing at a file. it depicts something recognizable: a desk with a laptop, a monitor showing a dashboard, a phone with an app screen. the craft is in the details, so the eyes stay on it.

this skill applies to illustration only. preserve the surrounding layout, copy, typography, palette, spacing, and motion unless the request asks to change them too.

## core rule

- draw objects, not effects. a beautiful artwork is a readable scene built from bezels, screens, stands, keyboards, ports, shadows, and small accessories. a radial gradient with scattered circles is not an artwork.
- keep the svg inline in the document. external `<img>` files lose css targeting, animation hooks, and id-based reveal effects.
- match the host design system. take colors, stroke weights, corner radii, and light direction from the surrounding ui, then apply them consistently across every artwork in a set.
- keep the canvas transparent. the host surface shows through; never paint a full-canvas background rect or gradient, and never bake a card color into the artwork.
- never ship a generic placeholder. if a set needs three artworks, make three different scenes of equal detail, not three recolors of one blob.

## workflow

1. inspect the element being replaced: its box, aspect ratio, css selectors, ids, background color, and any animation or script that targets it.
2. note the design system: 4 to 6 colors, stroke widths, radii, shadow opacity, font stack, and whether corners are square or rounded.
3. choose a scene per artwork: the devices and the story they tell (a dashboard, a design tool, a product trio). sketch the layer order before writing markup.
4. build the svg in layers, from back to front, with `<defs>` at the top and unique ids.
5. keep the host attributes: viewbox, class, id, `aria-hidden`, and `preserveAspectRatio`, plus any ids css or js uses for reveal animation.
6. render in a real browser at the final size and at the narrow breakpoint. check for clipping, id collisions, and broken animations.
7. run `scripts/check-svg.mjs` on the result to catch slop and structural problems.

## layer order

| layer | contents |
| --- | --- |
| defs | linear gradients for metal and screens only; one id namespace per artwork |
| canvas | transparent; the host surface shows through, with no background rect or gradient |
| ambient | one or two large quiet circles or a dot grid, low opacity, never the main subject |
| ground | desk line, soft ellipse shadow, surface edge with a lighter top highlight |
| main devices | screen bezel, display area, body, stand, base drawn as separate shapes |
| screen ui | window controls, toolbar, side panel, cards, bar charts, line charts, text rules |
| detail | camera dots, vents, ports, keyboard key grid, trackpad, hinges, cable curves |
| accessories | coffee cup, sticky note, plant, mouse, trackpad, mac mini, speakers |
| accents | a few orange or yellow dots and short rules to lead the eye |

keep that order. drawing a device before the ground makes it float; adding accents before the device makes them disappear behind it.

## palette and geometry

- use a compact palette: deep navy `#07465F`, mid blue `#0071A5`, light blue `#88CBE4`, orange `#F47D41`, yellow `#F1C74F`, plus white and near-black. swap in the host tokens when they differ.
- gradients belong on metal bodies and screens only, as two-stop vertical or diagonal ramps with modest contrast. no rainbow, no glow, no mesh.
- one stroke width family, usually 2 to 3 units in viewbox space. use it for outlines, cables, and chart lines.
- corner radii: 9 to 12 on device shells, 4 to 6 on screens and cards, 2 to 3 on keys and chips.
- one light direction for the whole set: highlights on top edges, shadows below and slightly to the right, all at 10 to 18 percent opacity.
- square viewboxes such as `0 0 400 400`, or the exact viewbox of the svg being replaced. keep `preserveAspectRatio="xMidYMid slice"` when the host css stretches the box.

## rules

- every shape must depict something. no orphan circles, no floating rings, no random isometric cubes, no decorative `<filter>` blurs.
- the canvas stays transparent: no full-viewbox `<rect>` fill, no background gradient def, no baked card color. ambient shapes are fine because they are part of the scene.
- screens must show believable ui: a toolbar with three window dots, a header rule, a panel of small rules, a card with a chart, at least one accent block. avoid lorem text; use short rules instead.
- give devices physical detail: camera dot, bezel inset, chin, stand, base trapezoid, trackpad, port, and a visible keyboard with an actual key grid.
- keep ids unique per document. prefix gradient and clip ids per artwork (`acA-`, `acB-`, `acC-`) so several inlined svgs cannot collide.
- when replacing an existing svg, keep any ids that css or js targets (`#Clear`, `#Direction`, `#Digital`, arrow ids) so the reveal animation still runs.
- no external references: no `<image>`, no `url(...)`, no web fonts inside `<text>`. use `font-family="... , sans-serif"` with system fallbacks when lettering is needed.
- decorative art is `aria-hidden="true"`; meaningful art gets `role="img"` and a `<title>`.
- keep the hosting css untouched. add only the minimum rule needed to size the svg if the host used a background-image div before.

## common mistakes

- shipping gradient blobs, orbit rings, or abstract waves and calling them illustration.
- painting a full-canvas background rect or gradient so the artwork stops matching the host surface.
- using the same composition three times with different colors instead of three crafted scenes.
- stripping the ids or classes that the host css and reveal scripts depend on.
- reusing a gradient id across inlined svgs, which makes later artworks borrow the wrong fill.
- adding glowing circles, heavy shadows, or neon strokes to fake richness.
- leaving screens blank or filling them with unreadable tiny text.
- changing the surrounding copy, fonts, or layout while swapping an image.
- forgetting to render at the real size, so details that looked fine in a 400px viewbox vanish in a 250px card.

## verification checklist

1. each artwork depicts a readable scene with devices, desk, and small accessories on a transparent canvas.
2. the set uses one palette, one stroke family, one radius family, and one light direction.
3. gradient and clip ids are unique across all svgs inlined on the page.
4. host classes, ids, viewbox, and animation hooks are preserved.
5. `preserveAspectRatio` and the host css sizing rules produce no clipping at desktop and narrow widths.
6. screens show believable ui; no lorem text, no external assets or fonts.
7. decorative svgs are `aria-hidden`; meaningful ones have a title.
8. reveal animations, sliders, and hover states still fire, with no console errors.
9. no unrelated copy, typography, colors, icons, or layout changed.
10. `scripts/check-svg.mjs` reports no errors.

## references

- `references/anatomy.md`: layer construction, device geometry, screen ui, detail recipes, and id namespacing.
- `references/recipes.md`: worked recipes for a macbook and mac mini desk, an external monitor and macbook, an imac studio, a device trio, and typographic headline svgs with animation hooks.
- `examples/`: five complete svg artworks to copy and adapt.
- `scripts/check-svg.mjs`: structural and slop checks for inline svg artworks.
