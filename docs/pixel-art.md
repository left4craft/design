# Drawing Ember Pixel

Ember Pixel should feel like coming back to a small lakeside server at sunset. Start with one recognizable silhouette, warm light and a hint of other players. A lit cabin window, a stall full of fruit or a path through the trees tells the story.

![Server marks, listing banner and game mode sprites](../concepts/previews/pixel/marks.png)

## Pick a canvas first

| Use | Native pixels | Composition |
| --- | --- | --- |
| Mode sprite | 16 × 16 transparent | Center one pine, gem or mushroom. Leave a clear column at each side. Match visual weight at 4×. |
| Browser icon | 16 × 16 transparent | Recompose the main silhouette. Combine small details into one or two clusters. Leave transparent corners. |
| Server icon | 64 × 64 opaque | One bold subject inside a stepped spruce frame. Keep key details inside the central 52px. Inspect at 32 and 64 pixels. |
| Listing banner | 468 × 60 opaque | Anchor a fire left and cabin right. Keep the central half quiet for the name and address. |
| Wide market | 480 × 96 | Stall centers at x = 65 and 415. Keep the center 50% clear through the top 55% of the image. |
| Medium market | 320 × 104 | Stall centers at x = 44 and 276. Bring trees toward the edges. |
| Compact market | 180 × 128 | Put stalls at the bottom. Reserve the upper 38% for text. |
| Page or status header | 320 × 96 | Center the subject near (220, 50). Keep important features between x = 145–285 and y = 20–80. The left edge fades on desktop and the top fades on phones. |
| Homepage | Responsive canvas | Draw the full sky and both banks for the actual aspect ratio. Keep the fire and cabin low on opposite sides. |

The store uses container widths of 860px and 560px to switch compositions. Test one pixel either side of each breakpoint. Use the complete image at its natural ratio. A central crop would lose the stalls.

[Compare the three market compositions](../concepts/previews/pixel/assets.png)

## Draw a matched pair

The [six example pairs](../packages/ui/art/marks.mjs) show how the central idea can survive a reduction from a server listing to a tiny browser tab. Draw both sizes independently. Start with the 16px sketch and add detail at 64px.

| Pair | Preserve at 16px | Add at 64px |
| --- | --- | --- |
| Campfire | Pale flame core, orange edge and charred logs | Split logs and loose sparks |
| L4 grove | Block letters and a bright green treeline | Three tiered spruces below the letters and a gold star |
| Sunset | Cream sun framed by dark pines | Layered mountain silhouettes and a golden reflection |
| Lantern | Handle loop, pale glass and brass ribs | Stepped copper cap, base and a few glints |
| Lodge | Pitched roof and warm windows | Chimney, entry steps and forest |
| Sky island | A pine on diamond-shaped turf | Hanging roots, clay strata and tiny flowers |

**L4 legibility** — reserve the upper half for the letters. Keep the crossbar of the 4 clear. Arrange three crowns in the lower half at different heights, with the tallest between the letters. Separate dark pine shadows from the background with a lit lime edge on the left. At 16px the foliage can merge into one strip, as long as the letters stay distinct.

Check each pair side by side in **Ember Pixel → Assets**. The large images show grid decisions. The smaller row shows the native 64px and 16px sizes at 100% browser zoom. Check the tab against dark and light browser chrome before adopting a pair.


## Palette and lighting

Pick one material row, one ink and a highlight for a sprite. Aim for 6–12 opaque colors and cap a 16px sprite at 16. The UI action green stays **#4CAF50**. It can appear in leaves, but a scene should still read as dusk.

| Material | Shadow → light |
| --- | --- |
| Pine | `#101E22` `#102625` `#203936` `#28544A` `#387753` `#4CAF50` `#8FD357` `#D3ED7B` |
| Timber | `#35202A` `#5B3030` `#904630` `#C9753D` `#FFCB73` |
| Fire | `#B53336` `#EC4B2F` `#FF7141` `#F3913C` `#FFE483` `#FFF5D8` |
| Crystal | `#243759` `#315783` `#2489AC` `#4CD4D7` `#B4F8ED` `#FFF5D8` |
| Hills | `#323140` `#51374B` `#824754` `#BE6054` `#E98D67` |
| Sky | `#FCA07D` `#FFB283` `#FFD38F` `#FFE6A4` |

- **Silhouette** — block in a solid shape at 1×. If the subject is hard to identify, simplify it before adding color. Use one-pixel dark outlines on small objects.
- **Light** — light portable objects from the upper left. Use a connected highlight and a darker lower-right plane. For fire or lamps, put the cream core inside yellow, orange and red bands.
- **Edges** — use short stair steps, solid clusters and square corners. Reserve isolated pixels for sparks, stars and glints. Set alpha to 0 or 255. No blurred shadows, texture filters or softened edges.
- **Depth** — layer pink ridges behind violet hills, then dark spruce silhouettes and a dark ground plane. Break up water with short horizontal strokes under the sun. Let scenery fall away under live text.
- **UI** — keep arrows, focus rings, labels and surrounding glints outside the sprite. Use Lucide for controls. Decorative illustrations can be hidden from assistive technology when adjacent text names the subject. Supply alt text when artwork carries information.

## Motion in landscapes

The [Campfire component](../packages/ui/src/Campfire.tsx) draws the whole scene on resize. During playback it restores a cached strip near the horizon and paints only small changes. Keep the headline, silhouettes, shore and overall brightness steady. The poster frame should work on its own.

| Element | Motion |
| --- | --- |
| Fire | Hold the logs in place. Vary flame tips by one or two grid pixels at 8 frames per second. Keep the cream core connected. |
| Embers | Give each spark a different start time. Rise for two to four seconds, drift to the right and fade out before the next spark. |
| Water | Move thin horizontal glints by up to two pixels. Use warmer, brighter strokes directly under the sun. Clip changes to open water so the banks remain still. |
| Chimney | Let small translucent puffs rise over six seconds in the same breeze as the sparks. |

Use animated landscapes sparingly. A still image keeps small icons, server listings and product choices easy to compare. Use `<Campfire animated={false} />` for a static render. The component honors changes to `prefers-reduced-motion` and pauses when the scene scrolls out of view or the document is hidden. Test those transitions, then inspect at least one loop on narrow and wide screens.

### Adding a page landscape

1. Add a named drawing function in [scenes](../packages/ui/src/scenes) using the same name as its file. Start with [the covered bridge](../packages/ui/src/scenes/join.ts). Use a fixed seed and draw the full canvas on each frame. Keep the seed independent of the animation.
2. Use `frames` from `./pixel.js` for the 12-second loop. Frame 96 should reproduce frame zero. The [shared canvas](../packages/ui/src/Landscape.tsx) handles timing, visibility and motion preferences.
3. Run `pnpm ui` to generate the JavaScript and declaration, then add the import to [the gallery](../concepts/src/pageScenes.ts). The explorer shows full frames and Storybook shows the header crops. Only the gallery needs every scene at once.
4. Check the first frame and the loop in both displays. Test the header at container widths of 320, 680, 681 and 1160 pixels. Run `pnpm test` and include the source and compiled files together.

## Briefs for new artwork

Start with the nearest small reference from [the PNG set](../packages/ui/assets). Attach it at native resolution and a nearest-neighbor enlargement if your drawing tool accepts references. State the new subject, viewing angle and intended size. Keep the same brief across alternatives and vary only the subject or silhouette. Use original shapes, without game textures, skins or logos from other games.

### Example for an inventory item

> Draw a single brass compass for the Left4Craft player guide. Use a 16 × 16 logical pixel grid with a transparent background. Center a round stepped silhouette, one-pixel dark plum outline, ivory face and a red needle pointing northeast. Leave one clear column on each side. Light from the upper left with flat timber and fire palette clusters. Use a maximum of twelve opaque colors. Match the visual weight of the Creative gem. Omit letters, numbers, background, glow, shadow and decorative particles.

### Example for a paired icon

> Design an original pixel-art wayfinding sign for Left4Craft. At 16 × 16 draw one amber arrow on a dark spruce post with a pale top edge and transparent corners. Keep the arrow clear at native size. Recompose at 64 × 64 with a stepped forest-green frame, warm side light, a pair of tiny firs at the base and a single gold glint. Keep the sign in front, with a clear gap between its silhouette and the trees. Use flat color, square cells and crisp stair steps. Omit lettering, soft shadows and texture noise.

### Example for a scene

> Draw a 480 × 96 pixel panorama of a lakeside festival at sunset. Put a small timber stage on the left bank and a lit food cart on the right. Show both roofs and their bases completely. Use dark pine framing, violet mountain layers, golden horizontal reflections and warm square lamps. Keep the central half of the sky clear for a live page title. Use whole-pixel steps, crisp flat clusters and a quiet foreground. Omit text, UI, logos, photographic lighting, blur and depth of field.

For the small version, specify a fresh 180 × 128 composition. Move each subject into a lower corner, preserve the horizon and leave the first 49 rows calm. Generated references can suggest silhouettes. Check the actual grid, color count and alpha in the finished master, even if the brief specified them.

## From sketch to export

1. Add a 16-row sprite to `icons` in [draw.mjs](../packages/ui/art/draw.mjs). Each character selects a palette entry and a dot leaves a clear pixel. A row such as `.....kmlggk.....` has 16 cells. For a scene, reuse `valley`, `pine`, `lantern` and the seeded drawing helpers. The responsive [homepage renderer](../packages/ui/src/Campfire.tsx) uses the same approach.
2. Register new icon pairs in [art.test.mjs](../packages/ui/tests/art.test.mjs) or add single assets to [system.test.mjs](../packages/ui/tests/system.test.mjs). Run `pnpm art`, then `pnpm test`. Commit both the source and PNG. Running the exporter overwrites generated PNGs.
3. Display sprites at 1×, 2× or 4× with `image-rendering: pixelated`. Keep the PNG at native size. Use nearest-neighbor for review enlargements. Never save an enlarged screenshot as the master.
4. Inspect the silhouette on both forest surfaces, compare neighboring sprites at equal scale and check alpha against a light background. Review scene edges, heading contrast and mobile wrapping in Storybook. Test the listing at 468 × 60 and the favicon at 16 × 16.
5. Add the approved asset to the [Assets view](../concepts/src/Assets.tsx). Keep web text live. Server listings that require a single flat file are the exception. Verify the server address before distribution.

