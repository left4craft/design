# Left4Craft design explorer

Open `dist/index.html` for the self-contained preview. To recreate it, run `pnpm install` and `pnpm build:preview` from the design repo root. Use `pnpm dev` for development.

**Ember Pixel** opens by default. It combines Ember’s softly rounded UI with Jersey 10 for the main title on each page. Plus Jakarta Sans covers section headings, controls and body text. See the [component library](../README.md) and [art guide](../docs/pixel-art.md).

The **Assets** tab shows the [19 proposed PNGs](previews/pixel/assets.png) at review sizes. Click a label to download the native file. Use **Try in tab** to audition any of the [six favicon designs](previews/pixel/icons.png).

Choose **Migration** in the first menu or open `dist/migration.html`. The [migration map](../docs/migration.md) links the rest of the website, wiki and status previews to their shared components.

## Screens

| Preview | Desktop | Mobile | Compare all four directions |
| --- | --- | --- | --- |
| Home | [Open](previews/pixel/home.jpg) | [Open](previews/pixel/home-mobile.jpg) | [Compare](previews/homepages.jpg) |
| Components | [Open](previews/pixel/components.jpg) | [Open](previews/pixel/components-mobile.jpg) | [Compare](previews/components.jpg) |
| Store | [Open](previews/pixel/store.jpg) | [Open](previews/pixel/store-mobile.jpg) | [Compare](previews/store.jpg) |
| Bans | [Open](previews/pixel/bans.jpg) | [Open](previews/pixel/bans-mobile.jpg) | [Compare](previews/bans.jpg) |
| Wiki | [Open](previews/pixel/wiki.jpg) | [Open](previews/pixel/wiki-mobile.jpg) | [Compare](previews/wiki.jpg) |

Use keys 1–4 or the direction selector to switch between Campfire, Ember, Ember Pixel and Firefly. The Type & UI group keeps the same centered landscape, primary green (#4CAF50), background (#102625), panel (#203936), accent (#FFCB73) and text (#FFF5D8). On Home, the Headline selector overrides the display face until the direction changes.

Use the page selector or site navigation to explore the samples. The store shows illustrative USD prices and perks based on a saved Left4Craft shop capture. The sample order has no account, payment or checkout integration. Moderation names, avatars, actions and dates are fictional. The five wiki guides are adapted from the local wiki. Links to Discord, the full wiki and server rules open external sites.

For a toolbar-free view, append `?clean&theme=pixel&view=store` to the preview URL. The theme values are `camp`, `ember`, `pixel` and `firefly`. View values are `page`, `kit`, `store`, `bans`, `wiki` and `assets` (Ember Pixel only).

## Other groups

- [Landscapes](previews/landscapes/homepages.jpg) includes Campfire, Meadow, Lantern Lodge and Starfall.
- [Earlier concepts](previews/earlier/homepages.jpg) includes Golden Hour, Block Party, Campfire and Build Crew.

This React and Tailwind 4 workspace app uses the logo, player portraits, earlier concepts’ Avalon photos and skins from left4web. The UI package draws the lakeside scene and supplies the market and mode sprites. LegacyItem.tsx preserves the early sprites. Pages.tsx contains the sample screens and their original pixel illustrations.
