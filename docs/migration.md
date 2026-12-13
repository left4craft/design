# Ember Pixel migration map

The applications own routing, data, content, permissions and external services. The sample pages use local state and fixtures. No sign-in emails, orders, votes or service requests are sent by the components. Voting links open the existing external directories when selected.

Run `pnpm build:preview` in the design repo. Open `concepts/dist/migration.html` or choose **Migration** in the first selector of the design explorer. Use the top-right selector to jump between examples. Desktop and phone renders are linked below.

## Website

Reviewed the public routes and components in `left4web/pages` and `left4web/components`. The onboarding counter and FizzBuzz exercises are development examples. They need only ordinary buttons and text. API routes and metadata have no independent visual surface.

| Routes | Building blocks | Try it |
| --- | --- | --- |
| Shared chrome, home | SiteHeader, SiteFooter, PageTitle, Button, ButtonLink, Panel, Badge, PlayerIdentity, Campfire, ModeSprite, GameModeCard, ServerAddress | [Home](../concepts/previews/pixel/home.jpg) · [Phone](../concepts/previews/pixel/home-mobile.jpg) |
| Join | Steps, Disclosure, Command, Callout, Gallery | [Join](../concepts/previews/migration/join.jpg) · [Phone](../concepts/previews/migration/join-mobile.jpg) |
| Login and account bar | LoginForm, AccountBar, TextField, Feedback. The provider action accepts custom content. | [Login](../concepts/previews/migration/login.jpg) · [Phone](../concepts/previews/migration/login-mobile.jpg) |
| Vote, vote/finished | VoteList, Feedback, Callout. Track opened links separately from confirmed votes. | [Vote](../concepts/previews/migration/vote.jpg) · [Phone](../concepts/previews/migration/vote-mobile.jpg) |
| Shop, products, details | StoreBanner, ProductCard, SegmentedControl, Gallery, Modal, ElapsedTime, Disclosure | [Products](../concepts/previews/migration/shop.jpg) · [Phone](../concepts/previews/migration/shop-mobile.jpg) |
| Product and subscription checkout, success | Cart, QuantityInput, RecipientForm, Checkbox, PlayerIdentity, Feedback | [Checkout](../concepts/previews/migration/checkout.jpg) · [Phone](../concepts/previews/migration/checkout-mobile.jpg) |
| Purchase history and receipts | PurchaseHistory, AccountBar, Modal, Feedback | [History](../concepts/previews/migration/history.jpg) · [Phone](../concepts/previews/migration/history-mobile.jpg) |
| Punishments list, history for/by, detail | ModerationTable, Pagination, SelectField, SearchField, SegmentedControl, PlayerIdentity, Modal | [History](../concepts/previews/migration/bans.jpg) · [Phone](../concepts/previews/migration/bans-mobile.jpg) |
| Terms and privacy | Article, PageTitle, Callout. The preview uses abbreviated sample content. Keep the original documents when migrating. | [Terms](../concepts/previews/migration/terms.jpg) · [Privacy](../concepts/previews/migration/privacy.jpg) |

In **Store & checkout**, try a one-time purchase and a recurring rank. Enter **Alex** to exercise a successful fixture lookup. Any other name shows the error state. Changing the name clears the verified player and confirmation boxes. The cart uses integer minor units, accepts a formatting callback and emits quantity zero to request removal. Retain the store's own price feed, username validation, checkout redirect, receipt URLs and billing portal. The sample account and prices are illustrative.

The moderation view demonstrates client filtering on fixtures. Use the actual application's paged results when connecting it. Pagination is one-based. Adapt server page numbering at the boundary. The record ID is separate from the player UUID. PlayerIdentity accepts a resolved image URL. Keep skin rendering and any interactive 3D head in the website.

### Website illustrations

The [PageHero example](../README.md#animated-page-headers) pairs a scene with one live title. Keep the title specific to the task. For example, use “Purchase history” once in the header and go straight to the receipts. The artwork is decorative and should never carry prices, status or instructions.

| Route or view | Scene export | Illustration |
| --- | --- | --- |
| `/` | `Campfire` from the main package | Lakeside campsite |
| `/join` | `join` | Covered bridge |
| `/login` | `login` | Mailbox |
| `/vote` | `vote` | Balloon fair |
| `/vote/finished` | `festival` | Lanterns above the lake |
| `/shop` | `ranks` | Hilltop keep |
| `/shop/products` | `market` | Treasure stall |
| `/shop/products/checkout` | `checkout` | Parcel cart |
| `/shop/subscription/checkout` | `subscription` | Clock tower |
| `/shop/success` | `delivery` | Cargo airship |
| `/shop/history` | `history` | Shop ledger |
| `/punishments` and paged lists | `moderation` | Watchtower |
| Player history for or by a player | `records` | Archive |
| Individual punishment | `report` | Sealed report |
| `/privacy` | `privacy` | Hidden waterfall |
| `/tos` | `terms` | Town hall |

## Wiki

Reviewed the 19 documents in `wiki/docs`, the custom header and `mkdocs.yml`. They span player guides, commands, economy, staff documentation, Discord, rules, old worlds and contributing.

| Existing content | React composition | Preview |
| --- | --- | --- |
| Sidebar, search, page path and heading links | GuideNav groups, Breadcrumbs, Contents. Pass aliases and search terms in each link's keywords. | [Chat](../concepts/previews/migration/wiki.jpg) · [Phone](../concepts/previews/migration/wiki-mobile.jpg) |
| Markdown, shortcuts, steps, help boxes, collapsible questions, media | Article, Command, Callout, Disclosure, Steps, Gallery. Pass revision, edit, previous and next links to Article. | [Survival](../concepts/previews/migration/wiki-survival.jpg) · [Phone](../concepts/previews/migration/wiki-survival-mobile.jpg) |
| Command aliases, rules, seeds, coordinates, archive links | DataTable with caption and column headers. The table scrolls independently on narrow screens. | [Downloads](../concepts/previews/migration/wiki-worlds.jpg) · [Phone](../concepts/previews/migration/wiki-worlds-mobile.jpg) |

Keep Markdown as the content source. Map headings, tables, admonitions, folds, links and images in the page renderer. Preserve existing IDs and paths, including named anchors, revision dates and links from outside the wiki. Map info, hint, quote, warning and question boxes to Callout tones. Use Disclosure for collapsible variants. GuideNav filters local navigation metadata. The site still needs its document index, full-text search, Markdown extensions and content build.

## Left4Status

Reviewed the Svelte dashboard, service detail route, chart, daily bars and the contracts in `left4status/packages/contracts`. The examples cover Velocity, Hub, Survival, Creative, Party Games, Main website and Wiki.

| Surface | React composition | Preview |
| --- | --- | --- |
| Overview, availability, freshness and events | StatusHero, RefreshBar, ServiceRow, StatusBadge, StatusLegend, UptimeBar, ActivityList, Callout | [Network](../concepts/previews/migration/status.jpg) · [Phone](../concepts/previews/migration/status-mobile.jpg) |
| Service detail | PerformanceChart with controlled range, metric picker and focusable sample inspection | [Survival](../concepts/previews/migration/status-survival.jpg) · [Velocity](../concepts/previews/migration/status-proxy.jpg) · [Wiki](../concepts/previews/migration/status-wiki.jpg) |

- Pass a row per configured service. Missing readings use `unknown`. On failure or after the existing 150-second freshness window set StatusHero to `stale`, set rows to `unknown` and omit current measurements. Keep refresh scheduling and the last good history in the app.
- Supply UTC dates and minute counts to UptimeBar. The rolling window includes today and 89 previous dates. Online, degraded and severe minutes count toward availability. Offline minutes count toward measured time. Unknown and maintenance minutes are excluded. A dash means there is no measured time.
- Pass sorted tuples `[timestampMs, players, tps, mspt]` to PerformanceChart. A null reading or a gap greater than ten minutes breaks the line. Time windows are 1, 7, 30 and 90 days. Proxy views show only players. Web services have no Minecraft metrics. Hover, touch or focus a range and use arrow keys to inspect readings.
- Storybook's **Migration** stories include loading, stale readings, outages, maintenance, empty data and unavailable metrics. The sample dashboard simulates refreshes.

## Integration

Import `@left4craft/ui/styles.css` once, or use the [Tailwind setup](../README.md). Wrap app content in `<div className="l4c-theme">` to opt into the component typography and native control defaults. Use `data-theme="light"` on the same element for the optional light appearance. Keep dialogs inside this boundary. The library uses React 19, native form controls and the browser's modal dialog behavior.

Use a [tagged Git dependency](../README.md#use-in-another-repository) in each consumer. Only the local explorer uses a workspace dependency.
