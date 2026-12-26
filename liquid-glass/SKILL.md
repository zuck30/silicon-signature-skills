---
name: liquid-glass
description: apply the liquid glass (backdrop) design language to controls, bars, sheets, and surfaces with real backdrop blur, lens refraction, vibrancy, tint, specular highlight, inner shadow, and press-to-scale motion. use for liquid glass or glassmorphism panels, frosted glass buttons, toggles, sliders, bottom tabs, bottom sheets, or compose multiplatform backdrop implementations.
---

![skill preview](./screenshot.webp)

# liquid glass

liquid glass is a live copy of the backdrop drawn into a foreground shape, then transformed: saturated, blurred, and refracted at the edges. it is based on the backdrop approach in Kyant0's AndroidLiquidGlass library, where every glass surface reads from a recorded copy of the scene behind it. apply that treatment to the surfaces the request names; preserve existing copy, layout, typography, icon families, and underlying palette unless the request asks to change them too.

## core rule

- glass is a backdrop pass, not a translucent fill. draw the scene into a backdrop layer and redraw it inside the glass shape with effects. a flat `rgba` fill plus a border is not liquid glass.
- apply effects in this exact order: color filter (`vibrancy`) then `blur` then `lens`. the lens shader needs the blurred, color-corrected image.
- use capsule shapes for bars, buttons, pills, toggles, sliders, and thumbs; circles for icon buttons; large rounded rectangles for sheets (44dp). lens refraction only works on rounded shapes.
- balance beauty and readability. add a surface tint over the refracted image so text and icons stay legible on busy backgrounds.
- give glass a physical edge: specular highlight, soft outer shadow, and an inner shadow when pressed. without them the glass reads as a flat sticker.
- animate inside the backdrop layer block so the content scales while the backdrop stays put. the backdrop must never inherit the press scale or drag translation.
- support fallbacks: blur and lens need android 12+ `RenderEffect`, and lens needs android 13+ `RuntimeShader`. on unsupported platforms use a frosted semi-opaque surface and keep the same geometry, highlight, and motion.

## effect stack

| pass | role | typical values |
| --- | --- | --- |
| color filter | boost saturation so the refracted color stays vivid | `vibrancy()`, saturation 1.5 |
| blur | soften the scene behind the glass | 2dp buttons, 4dp sheets, 8dp toggles, sliders, tabs |
| lens | bend the backdrop near the shape edge like thick glass | height 12 to 24dp, amount 14 to 48dp; enable chromatic aberration only while pressed |
| surface | restore contrast over the glass | white at 50 percent in light, `#FAFAFA` at 40 percent or `#121212` at 40 percent for dark tab bars |
| highlight | catch the light along the top rim | default 0.5dp white at 50 percent, plus blend at 45 degrees; ambient or plain white at 38 percent |
| shadow | lift the glass off the scene | 24dp radius, 4dp y offset, black at 10 percent; pressed uses 4dp and 5 percent |
| inner shadow | add depth inside the pressed rim | 24dp radius, 24dp y offset, black at 15 percent; 4 to 8dp while pressed |

## design tokens

| token | light | dark |
| --- | --- | --- |
| accent blue | `#0088FF` | `#0091FF` |
| accent green | `#34C759` | `#30D158` |
| control track | `#787878` at 20 percent | `#787880` at 36 percent |
| tab container | `#FAFAFA` at 40 percent | `#121212` at 40 percent |
| active tab pill | black at 10 percent | white at 10 percent |
| pressed overlay | black at 3 percent | black at 3 percent |
| glass surface | white at 50 percent | dark surface at 40 percent or keep white at 50 percent over dark media |
| tinted glass | tint with `BlendMode.Hue`, then tint at 75 percent | same |
| idle thumb | white | white |
| pressed thumb | clear tinted glass with lens | clear tinted glass with lens |

## component specs

### glass buttons

- capsule shape, 48dp tall, 16dp horizontal padding, 8dp gap between icon and label.
- effects: `vibrancy()`, `blur(2dp)`, `lens(12dp, 24dp)`.
- tinted variant: draw the tint with `BlendMode.Hue` first, then the tint at 75 percent alpha, so the backdrop hue adapts instead of being painted over.
- press feedback: scale by `1 + 4dp / height` at full press, add a soft radial white highlight (15 percent at the pointer, plus an 8 percent white wash) and stretch slightly toward the drag using `tanh(0.05 * offset / maxDimension)`.

### glass toggle

- track: capsule, 64dp by 28dp; unselected track uses the control track token, selected uses the accent green token.
- thumb: capsule, 40dp by 24dp, 2dp inset, travels 20dp between states.
- idle thumb is opaque white with an 8dp blur behind it. while pressed it scales to 1.5x, turns clear, and swaps blur for `lens(5dp, 10dp, chromaticAberration = true)`.
- pressed details: ambient highlight reduced to two thirds size and alpha tied to press progress, 4dp black shadow at 5 percent, inner shadow 4dp at press alpha.

### glass slider

- track: capsule, 6dp tall, full width; blank track uses the control track token, filled portion uses accent blue.
- thumb: capsule, 40dp by 24dp, centered on the progress point, clamped so it never pokes more than a quarter past either end.
- combine the page backdrop and the track backdrop with `rememberCombinedBackdrop` so the thumb refracts the page and the colored fill at once.
- effects while pressed: `lens(10dp, 14dp, chromaticAberration = true)` and 1.5x scale. idle: 8dp blur, opaque white surface, no chromatic aberration.
- outer shadow 4dp black at 5 percent; inner shadow 4 to 8dp at press alpha.

### glass bottom tabs

- container: capsule, 64dp tall, 4dp inner padding, full width; effects `vibrancy()`, `blur(8dp)`, `lens(24dp, 24dp)`. panel shifts up to 4dp toward the drag direction with an ease-out curve.
- selected pill: 56dp tall, fills one tab slot with 4dp horizontal padding, capsule shape. idle fill is the active tab pill token; while pressed it becomes clear glass with `lens(10dp, 14dp, chromaticAberration = true)`, default highlight, outer shadow, and an 8dp inner shadow.
- tab content: icon above label with 2dp gap, labels scale from 1 to 1.2 while pressed. the selected tab's icon and label are tinted with accent blue using a color filter.
- pressing the container scales the glass panel by `1 + 16dp / width`; content scales with it while the backdrop remains fixed.

### glass bottom sheets

- rounded rectangle with 44dp corners; effects `vibrancy()`, `blur(4dp)`, `lens(24dp, 48dp, chromaticAberration = true)`.
- surface tint white at 50 percent, safe content padding, anchored to the bottom edge, and no drop shadow unless the sheet floats above the scene.
- glass controls inside a glass sheet reference the sheet itself through an exported backdrop, not a fresh layer backdrop.

## motion

- press progress: `spring(dampingRatio = 1f, stiffness = 1000f, visibilityThreshold = 0.001f)`.
- icon button and highlight press: `spring(dampingRatio = 0.5f, stiffness = 300f, visibilityThreshold = 0.001f)`.
- thumb scale: x `spring(0.6f, 250f, 0.001f)`, y `spring(0.7f, 250f, 0.001f)`.
- value motion: `spring(1f, 1000f, visibilityThreshold)`; velocity settle: `spring(0.5f, 300f, visibilityThreshold * 10f)`.
- velocity stretch: divide x scale by `1 - clamp(velocity * 0.75, -0.2, 0.2)` and multiply y scale by `1 - clamp(velocity * 0.25, -0.2, 0.2)`.
- chromatic aberration belongs to the press state only; idle glass stays clean.

## implementation

### compose multiplatform (backdrop library)

add `implementation("io.github.kyant0:backdrop:<version>")`, record the scene into a layer backdrop, then draw the glass with `drawBackdrop`.

```kotlin
Box(Modifier.fillMaxSize()) {
    val backdrop = rememberLayerBackdrop {
        drawRect(Color.White)
        drawContent()
    }

    MainNavHost(modifier = Modifier.layerBackdrop(backdrop))

    Box(
        Modifier
            .align(Alignment.BottomCenter)
            .drawBackdrop(
                backdrop = backdrop,
                shape = { Capsule() },
                effects = {
                    vibrancy()
                    blur(8f.dp.toPx())
                    lens(24f.dp.toPx(), 24f.dp.toPx())
                },
                onDrawSurface = { drawRect(Color.White.copy(alpha = 0.5f)) }
            )
            .height(64f.dp)
            .fillMaxWidth()
    )
}
```

for glass on glass, pass `exportedBackdrop = rememberLayerBackdrop()` to the parent `drawBackdrop` and draw children against that backdrop. never wrap a parent in `layerBackdrop` and have its children read it back; that draw loop crashes the render thread.

see `references/backdrop-compose.md` for the full api, effect parameters, and complete component snippets.

### web and css

the same language maps to `backdrop-filter: saturate(1.5) blur(...)` plus an svg displacement filter for the lens edge. add a surface tint, inset specular highlight, soft outer shadow, and inset inner shadow with pseudo-elements. use `@supports not (backdrop-filter: blur(1px))` to fall back to a semi-opaque fill, honor `prefers-reduced-transparency`, and keep refraction and motion off when `prefers-reduced-motion` is set.

see `references/web-css.md` for css variables, refraction filter, component recipes, and accessibility fallbacks.

## common mistakes

- painting a semi-transparent rounded rectangle and calling it liquid glass.
- applying blur before vibrancy, or lens before blur, which washes out or bends the wrong pixels.
- forgetting `layerBackdrop` on the scene, leaving transparent holes where the glass should refract.
- scaling or translating the glass with an outer `graphicsLayer`, which drags the sampled backdrop along with it.
- leaving chromatic aberration on at rest, or refracting with a square shape.
- nesting `layerBackdrop` inside `drawBackdrop`, which crashes with a render-thread segfault.
- skipping the surface tint so labels disappear over busy media, or over-tinting until the backdrop effect is invisible.
- faking the lens with heavy borders, thick white strokes, or rainbow gradients.

## verification checklist

1. moving content behind each glass surface changes the color inside it, with visible edge refraction, not just blur.
2. effect order is vibrancy, then blur, then lens.
3. text and icons remain readable over light, dark, and busy media; surface tint is tuned per theme.
4. glass surfaces have a visible top rim highlight, soft outer shadow, and pressed inner shadow.
5. pressing scales or stretches the content while the refracted backdrop stays fixed.
6. chromatic aberration appears only during press or drag, and motion reduces cleanly under reduced-motion settings.
7. nested glass controls read the parent through an exported backdrop without crashing.
8. android 12 and earlier or unsupported browsers show a clean frosted fallback, not missing content.
9. no unrelated copy, typography, colors, icons, or layout were changed.

## references

- `references/backdrop-compose.md`: backdrop api, effect parameters, component snippets, and platform requirements.
- `references/web-css.md`: css tokens, refraction filter, component recipes, performance notes, and fallbacks.
