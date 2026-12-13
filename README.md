# Left4Craft · Ember Pixel

A React 19 and TypeScript component library, Tailwind CSS 4 theme, Storybook, and working page examples. The package is private while the design is being refined. The website, status app and wiki remain separate.

[Homepage](concepts/previews/pixel/home.jpg) · [Components](concepts/previews/pixel/components.jpg) · [Store](concepts/previews/pixel/store.jpg) · [Bans](concepts/previews/pixel/bans.jpg) · [Wiki](concepts/previews/pixel/wiki.jpg) · [Assets](concepts/previews/pixel/assets.png) · [Pixel art guide](docs/pixel-art.md)

## Run locally

Use Node 22.12+ or Node 24 and pnpm 10. Run these commands from the repo root.

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm test
```

Open `concepts/dist/index.html` directly for the offline explorer. Choose **Ember Pixel → Assets** to compare artwork or download native PNGs. The [explorer notes](concepts/README.md) cover sample data, mobile previews and previous concepts.

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Run the page explorer |
| `pnpm storybook` | Start the component workbench on port 6006 |
| `pnpm --filter @left4craft/ui dev` | Rebuild TypeScript while editing library components in a second terminal |
| `pnpm build:storybook` | Type-check and build the workbench into `storybook-static/` |
| `pnpm art` | Regenerate the ten native PNGs from their pixel masters |
| `pnpm test` | Check component markup, palette contrast, artwork dimensions, alpha and reproducibility |

## Use in a workspace app

Add `"@left4craft/ui": "workspace:*"` to dependencies, run `pnpm install` and `pnpm ui`, then import the theme once in your app stylesheet.

```css
@import 'tailwindcss';
@import '@left4craft/ui/tailwind.css';
```

For plain CSS, import `@left4craft/ui/styles.css` alone. It includes the font files, tokens and component styles. Component CSS uses the `l4c-` prefix and leaves page layout to the app. The [token file](packages/ui/tokens.css) is the source for [Tailwind utilities](packages/ui/tailwind.css).

```tsx
import { ButtonLink, GameModeCard, ServerAddress } from '@left4craft/ui'

export function StartPlaying() {
  return (
    <section className="bg-forest p-8 font-sans text-parchment">
      <h1 className="font-display text-6xl font-normal">Join Left4Craft</h1>
      <div className="my-6 flex flex-wrap items-center gap-4">
        <ServerAddress />
        <ButtonLink href="/wiki">Player guide</ButtonLink>
      </div>
      <h2 className="mb-10 text-2xl font-extrabold">Game modes</h2>
      <GameModeCard mode="survival" name="Survival" href="/wiki/gamemodes/survival/">
        Claim land, trade with players and build a town together.
      </GameModeCard>
    </section>
  )
}
```

## Design decisions

| Element | Rule |
| --- | --- |
| Primary | Use **#4CAF50** with **#081D0E** text for the main action. Secondary actions sit on a forest panel. |
| Surfaces | Use **#102625** behind **#203936** panels, **#FFF5D8** text, **#BED0BE** secondary text and **#FFCB73** accents. |
| Typography | Jersey 10 at regular weight for page titles and short display accents. Plus Jakarta Sans for all reading text, section headings, navigation, inputs, buttons and prices. Reserve monospace for literal commands and technical values. |
| Hierarchy | Body 15–17px with generous line spacing. Section headings 23–33px at weight 800. Leave the pixel face off tables and form labels. |
| Spacing | Use 4px increments, 16–24px gutters and 24px panel padding. Controls use 10px radii and panels use 16px. |
| Cards | Center one 64px mode sprite over each title. Allow at least 20px of clearance above cards and 40px between stacked rows. Keep the whole card a single link. |
| Scenes | Keep headings in HTML. Give the lakeside canvas a parent with a defined height. Use the market banner for shallow containers. |

## Library boundaries

[React exports](packages/ui/src/index.tsx) cover `Button`, `ButtonLink`, `Panel`, `Badge`, `SearchField`, `ServerAddress`, `ModeSprite`, `GameModeCard`, `Campfire` and `StoreBanner`. Use a button for actions, an anchor for navigation and an explicit label for search. `ServerAddress` defaults to `mc.left4craft.org` and selects the address for manual copying when clipboard access fails.

[Storybook](stories) shows the controls alone and in combinations. The [page explorer](concepts/src) owns routing, demo data, the comparison controls and page-specific patterns such as the moderation table. Add a story and exercise a real page when promoting a pattern into the library.

[Asset proposals](concepts/previews/pixel/marks.png) include a campfire server icon and an L4 alternative. The flame echoes the home scene and survives at favicon size. The monogram preserves more of the existing logo at a glance. The website preview still uses the current Left4Craft logo. Import files from `@left4craft/ui/assets/server-icon.png` or the other paths under [assets](packages/ui/assets).
