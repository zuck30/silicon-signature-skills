# liquid glass on the web

the backdrop library is compose-first, but the design language ports to css. the web build is an approximation: browsers expose backdrop blur and saturation directly, while edge refraction needs an svg displacement map or a canvas shader.

## tokens

```css
:root {
  --glass-accent-blue: #0088ff;
  --glass-accent-green: #34c759;
  --glass-track: rgba(120, 120, 120, 0.2);
  --glass-surface: rgba(255, 255, 255, 0.5);
  --glass-rim: rgba(255, 255, 255, 0.5);
  --glass-rim-soft: rgba(255, 255, 255, 0.38);
  --glass-shadow: rgba(0, 0, 0, 0.1);
  --glass-inner-shadow: rgba(0, 0, 0, 0.15);
  --glass-blur: 8px;
  --glass-saturate: 1.5;
  --glass-radius: 999px;
  color-scheme: light dark;
}

@media (prefers-color-scheme: dark) {
  :root {
    --glass-accent-blue: #0091ff;
    --glass-accent-green: #30d158;
    --glass-track: rgba(120, 120, 136, 0.36);
    --glass-tab-container: rgba(18, 18, 18, 0.4);
  }
}
```

## base glass surface

```css
.glass {
  position: relative;
  isolation: isolate;
  border-radius: var(--glass-radius);
  background: var(--glass-surface);
  -webkit-backdrop-filter: saturate(var(--glass-saturate)) blur(var(--glass-blur));
  backdrop-filter: saturate(var(--glass-saturate)) blur(var(--glass-blur));
  box-shadow:
    0 4px 24px var(--glass-shadow),
    inset 0 0 0 0.5px var(--glass-rim),
    inset 0 -12px 24px -18px var(--glass-inner-shadow);
  transform: translateZ(0);
}

.glass::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.55),
    rgba(255, 255, 255, 0.05) 45%,
    rgba(255, 255, 255, 0) 70%
  );
  mix-blend-mode: plus-lighter;
}

.glass::after {
  content: "";
  position: absolute;
  inset: 1px;
  border-radius: inherit;
  pointer-events: none;
  box-shadow: inset 0 -10px 18px -12px rgba(0, 0, 0, 0.15);
  opacity: 0;
  transition: opacity 180ms ease;
}

.glass:active::after {
  opacity: 1;
}
```

the backdrop-filter reads only what is painted behind the element. give the parent a real background and avoid an opaque sibling overlay covering it. keep `isolation: isolate` on the glass wrapper so pseudo-elements and blend modes stay scoped.

## surface recipes

| surface | blur | surface | extras |
| --- | --- | --- | --- |
| button | 2px | white 50 percent | radius 999px, height 48px, padding 0 16px |
| bottom bar | 8px | white 40 percent light, `#121212` 40 percent dark | height 64px, padding 4px |
| toggle track | 0 | track token, accent green when on | 64px by 28px, thumb 40px by 24px |
| slider track | 0 | track token, blue fill | height 6px, thumb 40px by 24px |
| bottom sheet | 4px | white 50 percent | radius 44px |
| tinted icon button | 4px | tint at 75 percent with hue blend | square or circle |

tinted glass in css: paint the tint in `background: color-mix(in oklab, var(--tint) 75%, transparent)` and add a hue layer with `background-blend-mode: hue` over a white base.

## edge refraction

true liquid glass bends the image near the rim. the lightest web version is an svg displacement filter applied to a duplicate backdrop layer, or to a `::before` copy with `backdrop-filter: url(#glass-refract)`.

```html
<svg width="0" height="0" aria-hidden="true" focusable="false">
  <filter id="glass-refract" x="-10%" y="-10%" width="120%" height="120%">
    <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="soft" />
    <feImage
      href="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='64'><defs><radialGradient id='g' cx='50%' cy='50%' r='50%'><stop offset='60%' stop-color='%23808080'/><stop offset='100%' stop-color='%23000'/></radialGradient></defs><rect width='160' height='64' fill='url(%23g)'/></svg>"
      result="map"
    />
    <feDisplacementMap in="soft" in2="map" scale="18" xChannelSelector="R" yChannelSelector="G" />
  </filter>
</svg>
```

```css
.glass-refract {
  overflow: hidden;
  border-radius: var(--glass-radius);
}

.glass-refract::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  -webkit-backdrop-filter: saturate(1.5) blur(4px) url(#glass-refract);
  backdrop-filter: saturate(1.5) blur(4px) url(#glass-refract);
  pointer-events: none;
}
```

notes:

- `backdrop-filter: url(...)` support is limited and varies by browser; feature-detect with `CSS.supports("backdrop-filter", "url(#glass-refract)")` and keep the plain blur surface as the baseline.
- a displacement map needs a neutral gray center so the middle of the glass stays undistorted and only the rim bends. scale it per element size or keep the element size fixed.
- for production-grade refraction, render the scene to a canvas and sample it in webgl with a signed-distance-field shader that matches the compose lens: map distance-to-edge through `1 - sqrt(1 - x²)` and offset the sample along the edge normal.
- chromatic aberration is a pressed-state accent: subtly offset red and blue samples along the edge normal only while `:active` or dragging.

## interaction and motion

```css
.glass {
  transition:
    transform 220ms cubic-bezier(0.34, 1.56, 0.64, 1),
    backdrop-filter 180ms ease;
}

.glass:active {
  transform: scale(calc(1 + 4px / var(--glass-height, 48px)));
}

@media (prefers-reduced-motion: reduce) {
  .glass,
  .glass::after {
    transition: none;
  }
  .glass:active {
    transform: none;
  }
}
```

- pressed state expands the glass slightly (about 4px of growth on buttons and bars, 1.5x on toggle and slider thumbs).
- scale the content, not the background. if a wrapper needs to scale while the backdrop should stay fixed, animate a child layer and let the glass stay in place.
- spring feel: approximate with `cubic-bezier(0.34, 1.56, 0.64, 1)` for press and `cubic-bezier(0.2, 0.8, 0.2, 1)` for value settles.
- skip parallax, velocity stretch, and drag-follow effects under reduced motion.

## accessibility and fallbacks

```css
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .glass {
    background: rgba(250, 250, 250, 0.88);
  }
  @media (prefers-color-scheme: dark) {
    .glass {
      background: rgba(18, 18, 18, 0.82);
    }
  }
}

@media (prefers-reduced-transparency: reduce) {
  .glass {
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
    background: #fafafa;
  }
  @media (prefers-color-scheme: dark) {
    .glass {
      background: #121212;
    }
  }
}
```

- keep text contrast at least 4.5:1 over the tinted surface, not over the raw wallpaper. test over the busiest and lightest part of the scene.
- do not put long body copy on glass. use glass for controls, bars, sheets, and short labels.
- keep focus rings visible on glass surfaces and never rely on the highlight alone to show focus.
- test with a moving or high-contrast background, a dark theme, and browser zoom at 200 percent.

## performance

- animate only `transform` and `opacity`; avoid animating `backdrop-filter` on large surfaces.
- layer count matters: many small glass elements over a busy page cost more than one glass bar. prefer one glass container with content inside over several overlapping panes.
- promote glass elements with `will-change: transform` only during an active gesture, then remove it.
- cap blur radii at 8 to 12px on the web; the compose library's 2 to 8dp range is a good guide.
- provide a static image or gradient fallback for very low-power devices if the interface still works without live refraction.
