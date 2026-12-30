# anatomy of an inline svg artwork

this reference breaks down how the crafted artworks are built, so a new one can be assembled from the same parts.

## root element

```xml
<svg id="art-a" class="host-class" viewBox="0 0 400 400"
     preserveAspectRatio="xMidYMid slice"
     xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
```

- keep `id` and `class` from the host element when replacing an existing svg or background-image div.
- square viewboxes fit card-like slots; wide viewboxes such as `0 0 711.2 369.7` fit banner-like slots.
- `xMidYMid slice` behaves like `object-fit: cover` when css stretches the box.
- `aria-hidden="true"` for decoration. use `role="img"` plus `<title>` when the art carries meaning.

## defs

use only two-stop gradients, one namespace per artwork:

```xml
<defs>
  <linearGradient id="acA-bg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#F2FAFD"/><stop offset="1" stop-color="#CDE7F4"/>
  </linearGradient>
  <linearGradient id="acA-screen" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#0B7FA8"/><stop offset="1" stop-color="#07465F"/>
  </linearGradient>
  <linearGradient id="acA-metal" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#E6EEF2"/><stop offset="1" stop-color="#B8C9D4"/>
  </linearGradient>
</defs>
```

prefix ids (`acA-`, `acB-`, `acC-`). a document with three inlined artworks and a shared `g1` gradient will silently borrow the wrong fill.

skip `<filter>`, `<clipPath>`, `<pattern>`, `<image>`, and `<mask>` unless the scene truly needs them. they add complexity without adding craft.

## background and ambient

```xml
<rect width="400" height="400" fill="url(#acA-bg)"/>
<circle cx="322" cy="78" r="62" fill="#F1C74F" opacity=".28"/>
<circle cx="58" cy="66" r="30" fill="#88CBE4" opacity=".35"/>
```

ambient shapes are quiet: large, low opacity, and few. a dot grid is built from a `<g>` of small circles at 24 to 30 unit spacing, 12 percent opacity. its job is texture, not subject.

## ground

```xml
<ellipse cx="200" cy="332" rx="176" ry="18" fill="#07465F" opacity=".10"/>
<rect x="16" y="316" width="368" height="8" rx="4" fill="#A9C4D3"/>
<rect x="16" y="324" width="368" height="3" rx="1.5" fill="#7FA3B8" opacity=".7"/>
```

three marks: soft contact shadow, desk top, desk edge highlight. everything sits on this line.

## device shells

### laptop or macbook

- screen shell: rounded rectangle, dark navy, `rx="9"`.
- screen: inset rounded rectangle filled with the screen gradient, `rx="4"`.
- camera dot: 1.4 unit circle on the top bezel.
- base: trapezoid path widening toward the viewer, filled with the metal gradient, plus a thin white top edge and a small rounded trackpad.
- example: `<path d="M198 220h180l14 24H184z" fill="url(#acA-metal)"/>`.

### desktop monitor or imac

- shell and screen as above, plus a chin strip, a narrow stand rect, and a wide foot trapezoid.
- camera dot on the top bezel, small logo dot on the chin.

### mac mini

- rounded box `rx="7"`, light metal fill with a 2 unit stroke.
- thin white top strip, small dark dot on the face, and a short dark strip under it for the ports.

### tablet and phone

- shell `rx="11"` or `rx="12"`, inset screen, small speaker slit, home dot or circle.
- phone screens use a light fill with a colored header card, chart line, and a primary button block.

## screen ui

every screen gets the same ui language:

1. translucent toolbar strip with three small window dots (orange, yellow, light blue).
2. a header rule (white at 60 to 75 percent) and a shorter sub-rule (30 to 45 percent).
3. one or two cards: translucent white rounded rectangles or near-white panels.
4. data: a bar group in light blue, a line chart in yellow with round caps, or an accent block in orange.
5. one quiet text-rule group at low opacity.

charts are paths, not libraries:

```xml
<path d="M126 158l14-14 12 8 14-18 12 10" fill="none"
      stroke="#F1C74F" stroke-width="2.6"
      stroke-linecap="round" stroke-linejoin="round"/>
```

## details that sell the scene

- keyboard: light rounded rect with a 2 unit stroke, filled with two rows of small `rx="1.5"` key rects, one wide spacebar.
- trackpad: small rounded rect beside the keyboard.
- cable: short curved `<path>` in light blue with round caps.
- accessories: coffee cup (trapezoid body, white rim, handle arc), sticky note (small rotated yellow square with three rules), plant or pen when the composition has a gap.
- contact shadow under each device group, 10 percent navy.

## accents

two or three short rules and one or two solid dots in orange or yellow, placed on empty background areas to lead the eye. keep them under 10 elements total.

## consistency across a set

write the first artwork, then hold these constant for the rest:

- viewbox and ambient spacing.
- gradient id prefix pattern and stop colors.
- stroke width, radii, desk y position, and shadow opacity.
- screen ui recipe and chart colors.

change only the scene: which devices appear, where they sit, and what their screens show.

## preserving animation hooks

when a host svg has ids that css or js targets, keep them on the new elements:

- `body.loaded` reveal rules commonly target ids such as `#Clear`, `#Direction`, `#Digital`, `#OrangeArrow`, `#BlueArrow`, `#YellowArrow`.
- put those ids on the `<g>` or `<path>` that replaced the original group, so the existing transitions still fire.
- for typographic headline svgs, `<text>` with `textLength` and `lengthAdjust="spacingAndGlyphs"` guarantees the words fit the original viewbox without a font file.
