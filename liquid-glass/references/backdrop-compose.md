# backdrop compose reference

source: Kyant0, AndroidLiquidGlass (Backdrop), Apache-2.0. docs: `https://kyant.gitbook.io/backdrop`.

## dependency

```kotlin
dependencies {
    implementation("io.github.kyant0:backdrop:<version>")
}
```

`com.kyant.shapes` supplies smooth shapes such as `Capsule`, `ContinuousCapsule`, and rounded rectangles. standard `RoundedCornerShape` and `CircleShape` also work with the lens shader.

## platform requirements

- backdrop effects are built on `RenderEffect`, so they require android 12 (api 31) and above.
- lens refraction uses `RuntimeShader`, so it requires android 13 (api 33) and above. on older versions the `lens` call is a no-op.
- ios, desktop, and wasm targets are supported by the multiplatform source set, but verify lens support on each target you ship.
- always pair the effect with a readable surface tint so older devices degrade to a clean frosted panel.

## backdrops

| constructor | use |
| --- | --- |
| `rememberLayerBackdrop { ... }` | record composable content or custom draw commands with `Modifier.layerBackdrop(backdrop)`; coordinates dependent |
| `rememberBackdrop(backdrop) { drawBackdrop -> ... }` | wrap and transform another backdrop, for example scaling a thumb's track sample |
| `rememberCombinedBackdrop(a, b)` | merge several backdrops so a thumb refracts both the page and its track |
| `rememberCanvasBackdrop { ... }` | draw custom content into an empty backdrop; coordinates independent |
| `emptyBackdrop` | draws nothing |

record the root background as well as the content when the glass can sit outside the content bounds:

```kotlin
val backdrop = rememberLayerBackdrop {
    drawRect(backgroundColor)
    drawContent()
}
```

## drawBackdrop parameters

```kotlin
Modifier.drawBackdrop(
    backdrop = backdrop,
    shape = { Capsule() },
    effects = {
        vibrancy()
        blur(8f.dp.toPx())
        lens(24f.dp.toPx(), 24f.dp.toPx())
    },
    highlight = { Highlight.Default },
    shadow = { Shadow.Default },
    innerShadow = null,
    layerBlock = null,
    exportedBackdrop = null,
    onDrawSurface = { drawRect(Color.White.copy(alpha = 0.5f)) }
)
```

- `drawPlainBackdrop` is the same modifier without the default highlight and shadow decoration.
- `highlight`, `shadow`, and `innerShadow` are lambdas returning the decoration or `null` to disable it.
- `layerBlock` runs as a graphics layer on the glass content only. use it for press scale, velocity stretch, and drag offsets so the backdrop sample stays anchored.
- `exportedBackdrop` writes the drawn glass surface into a new backdrop for glass-on-glass children while skipping the recursive content draw.
- `onDrawSurface` paints the tint after the refracted backdrop and before the content.

## effects

order matters: color filter, then blur, then lens.

| call | notes |
| --- | --- |
| `vibrancy()` | saturation 1.5, the standard color pass |
| `blur(radius, tileMode = TileMode.Clamp)` | radius in pixels; 2 to 8dp is the normal range |
| `lens(refractionHeight, refractionAmount, depthEffect = false, chromaticAberration = false)` | height should stay within `shape.minCornerRadius`; amount within `size.minDimension` |
| `colorControls(brightness, contrast, saturation)` | custom color pass |
| `opacity(alpha)` | fade the sampled backdrop |
| `colorFilter(filter)` | custom `ColorFilter` |
| `exposureAdjustment(ev)` | exposure correction |
| `gammaAdjustment(power)` | android 13+ |
| `effect(renderEffect)` | custom `RenderEffect` |
| `runtimeShaderEffect(key, shader, uniformName, block)` | custom AGSL shader |

## decoration defaults

```kotlin
// Highlight
Highlight.Default // width 0.5dp, blur 0.25dp, white 50 percent, BlendMode.Plus, 45 degrees
Highlight.Ambient // white 38 percent, normal blend, shader-based rim
Highlight.Plain   // white 38 percent, BlendMode.Plus

// Shadow
Shadow(radius = 24.dp, offset = DpOffset(0.dp, 4.dp), color = Color.Black.copy(alpha = 0.1f))

// InnerShadow
InnerShadow(radius = 24.dp, offset = DpOffset(0.dp, 24.dp), color = Color.Black.copy(alpha = 0.15f))
```

## component snippets

### tinted glass button

```kotlin
Row(
    Modifier
        .drawBackdrop(
            backdrop = backdrop,
            shape = { Capsule() },
            effects = {
                vibrancy()
                blur(2f.dp.toPx())
                lens(12f.dp.toPx(), 24f.dp.toPx())
            },
            layerBlock = {
                val scale = 1f + 4f.dp.toPx() / size.height * pressProgress
                scaleX = scale
                scaleY = scale
            },
            onDrawSurface = {
                val tint = Color(0xFF0088FF)
                drawRect(tint, blendMode = BlendMode.Hue)
                drawRect(tint.copy(alpha = 0.75f))
            }
        )
        .height(48.dp)
        .padding(horizontal = 16.dp),
    horizontalArrangement = Arrangement.spacedBy(8.dp, Alignment.CenterHorizontally),
    verticalAlignment = Alignment.CenterVertically
) {
    Icon(Icons.Default.Add, contentDescription = null)
    Text("action")
}
```

### toggle thumb

```kotlin
val trackBackdrop = rememberLayerBackdrop()

Box(Modifier.size(64.dp, 28.dp)) {
    Box(
        Modifier
            .layerBackdrop(trackBackdrop)
            .clip(Capsule())
            .drawBehind {
                drawRect(lerp(trackColor, accentColor, fraction))
            }
            .size(64.dp, 28.dp)
    )

    Box(
        Modifier
            .offset(x = lerp(2.dp, 22.dp, fraction))
            .drawBackdrop(
                backdrop = rememberCombinedBackdrop(
                    backdrop,
                    rememberBackdrop(trackBackdrop) { drawBackdrop ->
                        val progress = pressProgress
                        scale(lerp(2f / 3f, 0.75f, progress), lerp(0f, 0.75f, progress)) {
                            drawBackdrop()
                        }
                    }
                ),
                shape = { Capsule() },
                effects = {
                    blur(8.dp.toPx() * (1f - pressProgress))
                    lens(
                        5.dp.toPx() * pressProgress,
                        10.dp.toPx() * pressProgress,
                        chromaticAberration = true
                    )
                },
                highlight = {
                    Highlight.Ambient.copy(
                        width = Highlight.Ambient.width / 1.5f,
                        blurRadius = Highlight.Ambient.blurRadius / 1.5f,
                        alpha = pressProgress
                    )
                },
                shadow = { Shadow(radius = 4.dp, color = Color.Black.copy(alpha = 0.05f)) },
                innerShadow = { InnerShadow(radius = 4.dp * pressProgress, alpha = pressProgress) },
                layerBlock = {
                    scaleX = thumbScaleX
                    scaleY = thumbScaleY
                },
                onDrawSurface = { drawRect(Color.White.copy(alpha = 1f - pressProgress)) }
            )
            .size(40.dp, 24.dp)
    )
}
```

### slider thumb over track

```kotlin
val trackBackdrop = rememberLayerBackdrop()

BoxWithConstraints(Modifier.fillMaxWidth()) {
    Box(Modifier.layerBackdrop(trackBackdrop)) {
        Box(Modifier.clip(Capsule()).background(trackColor).height(6.dp).fillMaxWidth())
        Box(Modifier.clip(Capsule()).background(accentColor).height(6.dp).fillMaxWidth(progress))
    }

    Box(
        Modifier
            .graphicsLayer {
                translationX = (-size.width / 2f + trackWidth * progress)
                    .fastCoerceIn(-size.width / 4f, trackWidth - size.width * 3f / 4f)
            }
            .drawBackdrop(
                backdrop = rememberCombinedBackdrop(
                    backdrop,
                    rememberBackdrop(trackBackdrop) { drawBackdrop ->
                        scale(lerp(2f / 3f, 1f, pressProgress), lerp(0f, 1f, pressProgress)) {
                            drawBackdrop()
                        }
                    }
                ),
                shape = { Capsule() },
                effects = {
                    blur(8.dp.toPx() * (1f - pressProgress))
                    lens(
                        10.dp.toPx() * pressProgress,
                        14.dp.toPx() * pressProgress,
                        chromaticAberration = true
                    )
                },
                highlight = {
                    Highlight.Ambient.copy(
                        width = Highlight.Ambient.width / 1.5f,
                        blurRadius = Highlight.Ambient.blurRadius / 1.5f,
                        alpha = pressProgress
                    )
                },
                shadow = { Shadow(radius = 4.dp, color = Color.Black.copy(alpha = 0.05f)) },
                innerShadow = { InnerShadow(radius = 4.dp * pressProgress, alpha = pressProgress) },
                onDrawSurface = { drawRect(Color.White.copy(alpha = 1f - pressProgress)) }
            )
            .size(40.dp, 24.dp)
    )
}
```

### glass bottom sheet with nested glass button

```kotlin
val bottomSheetBackdrop = rememberLayerBackdrop()

Column(
    Modifier
        .drawBackdrop(
            backdrop = backdrop,
            shape = { RoundedCornerShape(44.dp) },
            effects = {
                vibrancy()
                blur(4.dp.toPx())
                lens(24.dp.toPx(), 48.dp.toPx(), chromaticAberration = true)
            },
            exportedBackdrop = bottomSheetBackdrop,
            onDrawSurface = { drawRect(Color.White.copy(alpha = 0.5f)) }
        )
        .fillMaxWidth()
) {
    Spacer(Modifier.height(256.dp))
    Box(
        Modifier
            .padding(16.dp)
            .drawBackdrop(
                backdrop = bottomSheetBackdrop,
                shape = { CircleShape },
                shadow = null,
                effects = {
                    vibrancy()
                    blur(4.dp.toPx())
                    lens(16.dp.toPx(), 32.dp.toPx())
                },
                onDrawSurface = { drawRect(Color.White.copy(alpha = 0.5f)) }
            )
            .height(56.dp)
            .fillMaxWidth()
    )
}
```

## sensor-driven stretch

the catalog also explores a sensor-driven glass stretch: `InteractiveHighlight` adds a radial white shader (15 percent at the pointer) plus an 8 percent white wash on press, and the button translates its sampled layer with `maxOffset * tanh(0.05 * offset / maxOffset)` while stretching along the drag axis. keep this optional and disable it under reduced-motion settings.

## pitfalls

- `lens` requires a rounded-rectangle or corner-based shape; other shapes throw `UnsupportedOperationException`.
- `layerBackdrop` on a parent whose children draw against the same backdrop creates a render loop and a native crash. use `exportedBackdrop` instead.
- applying `graphicsLayer` scale or translation before `drawBackdrop` moves the shape and samples the wrong part of the backdrop; put it in `layerBlock`.
- on android 12 and below the lens is skipped and blur still works; check that the surface tint alone keeps content readable.
