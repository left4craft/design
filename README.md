# Left4Craft · Ember Pixel

A React 19 and TypeScript component library, Tailwind CSS 4 theme, Storybook, and working page examples. Install the package from a tagged Git revision. The private flag prevents accidental publication to npm. The website, status app and wiki remain separate.

[Migration map](docs/migration.md) · [Homepage](concepts/previews/pixel/home.jpg) · [Components](concepts/previews/pixel/components.jpg) · [Store](concepts/previews/pixel/store.jpg) · [Bans](concepts/previews/pixel/bans.jpg) · [Wiki](concepts/previews/pixel/wiki.jpg) · [Assets](concepts/previews/pixel/assets.png) · [Pixel art guide](docs/pixel-art.md)

## Run locally

Use Node 22.12+ or Node 24 and pnpm 10. Run these commands from the repo root.

```sh
pnpm install --frozen-lockfile
pnpm build:preview
pnpm test
```

Open `concepts/dist/index.html` directly for the offline explorer. Select **Migration** in the first dropdown or open `concepts/dist/migration.html` to try the website, wiki and status examples. Choose **Ember Pixel → Assets** to compare artwork, try each favicon in the current tab or download native PNGs. The [explorer notes](concepts/README.md) cover sample data, mobile previews and previous concepts.

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Run the page explorer |
| `pnpm storybook` | Start the component workbench on port 6006 |
| `pnpm ui:watch` | Rebuild TypeScript while editing library components in a second terminal |
| `pnpm build:storybook` | Type-check and build the workbench into `storybook-static/` |
| `pnpm art` | Regenerate the native PNGs and favicon from their pixel masters |
| `pnpm test` | Check component markup, palette contrast, artwork dimensions, alpha and reproducibility |

## Use in another repository

Install a tag that exists on GitHub, or replace the tag with a commit hash. For example, after releasing v0.1.0, use this dependency with npm or pnpm and commit the resulting lockfile.

```json
{
  "dependencies": {
    "@left4craft/ui": "github:left4craft/design#v0.1.0"
  }
}
```

The app supplies React 19 and React DOM 19. Import the CSS once in the global entry point. For Next.js Pages Router with Tailwind 3, add `import '@left4craft/ui/styles.css'` in `pages/_app.js`. For Tailwind 4 use the following stylesheet.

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

## Animated page headers

Choose a scene in **Ember Pixel → Page landscapes** in Storybook. Import it directly in the route that uses it so the other illustrations stay out of that page's bundle.

```tsx
import { PageHero, ServerAddress } from '@left4craft/ui'
import { join } from '@left4craft/ui/scenes/join'

export function JoinHeader() {
  return (
    <PageHero scene={join} title="Join Left4Craft">
      <ServerAddress />
    </PageHero>
  )
}
```

`PageHero` renders the page's `h1`. Children are optional. Use `<Landscape draw={join} />` for the full illustration without a heading. Both components support `animated={false}` and pause for reduced motion, hidden tabs and offscreen canvases. The [migration map](docs/migration.md) lists the scenes by route.

## Cutting a Git release

The root manifest exports the library from `packages/ui`. The local explorer uses `workspace:*`. Keep the compiled JavaScript and declarations under `packages/ui/dist` in Git so consumers can disable install scripts. The preview build is named `build:preview` to avoid npm running dependency preparation for a root `build` script.

1. Set the release version in the root manifest. Run `pnpm install --frozen-lockfile`, `pnpm test`, `pnpm build:preview` and `pnpm build:storybook`.
2. Review and commit the source changes and matching generated files. Check `git status --short packages/ui/dist` after rebuilding to catch drift.
3. Tag that commit with the version prefixed by `v` and push the branch and tag. Use a fresh tag for each release.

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

The [React entry point](packages/ui/src/index.ts) exports the shared components. Read the [migration map](docs/migration.md) for route coverage, data contracts, and examples.

| Module | Contents |
| --- | --- |
| [Core](packages/ui/src/core.tsx) | Buttons, panels, badges, address copying, mode cards and scenes |
| [Page headers](packages/ui/src/PageHero.tsx) | Responsive page titles and animated [landscapes](packages/ui/src/scenes) |
| [Patterns](packages/ui/src/patterns.tsx) | Navigation, forms, dialog, tables, pagination, guide navigation, commands and article styles |
| [Commerce](packages/ui/src/commerce.tsx) | Sign-in, account actions, products, cart, recipient verification and voting links |
| [Records](packages/ui/src/records.tsx) | Moderation, purchase history, elapsed time and gallery controls |
| [Status](packages/ui/src/status.tsx) | Availability, metrics, refresh, status labels and events |

Wrap new screens in `<div className="l4c-theme">` for the shared page styles. Add `data-theme="light"` on that element to try the secondary color scheme. The [migration demo](concepts/src/migration) and [Storybook examples](stories) use the same package. The original explorer retains its comparison controls and earlier prototypes.

[Six icon pairs](concepts/previews/pixel/icons.png) include the campfire, L4 grove, sunset, lantern, lodge and sky island. Both sizes are drawn separately. The explorer uses the original website logo and lets you preview different browser icons until reload. Use `@left4craft/ui/assets/server-icon.png` or any other path under [assets](packages/ui/assets).

The lakeside scene animates at eight frames per second when visible. It honors reduced motion. Use `<Campfire animated={false} />` for still scenes. See the [art guide](docs/pixel-art.md) for native dimensions, color ramps, timing and export instructions.
