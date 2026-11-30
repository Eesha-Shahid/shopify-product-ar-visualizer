<p align="center">
  <img src="docs/assets/banner.svg" alt="ShopXR 3D & AR Product Visualiser" width="100%"/>
</p>

<h1 align="center">ShopXR · 3D & AR Product Visualiser</h1>

<p align="center">
  A Shopify app that puts interactive 3D models on product pages and anywhere else in the store,<br/>
  with dimensions, unit switching, variant swatches and "See In Your Space" augmented reality.
</p>

<p align="center">
  <img alt="React Router 7" src="https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white"/>
  <img alt="Polaris" src="https://img.shields.io/badge/Polaris-web_components-008060?logo=shopify&logoColor=white"/>
  <img alt="Prisma" src="https://img.shields.io/badge/Prisma-Postgres-2D3748?logo=prisma&logoColor=white"/>
  <img alt="model-viewer" src="https://img.shields.io/badge/model--viewer-4.0-1b8f8d"/>
  <img alt="Fly.io" src="https://img.shields.io/badge/deploy-Fly.io-7B3BE2?logo=flydotio&logoColor=white"/>
</p>

---

## Contents

- [What it does](#what-it-does)
- [Storefront: the theme app extension](#storefront-the-theme-app-extension)
- [Augmented reality](#augmented-reality)
- [The admin app](#the-admin-app)
- [Plans and billing](#plans-and-billing)
- [Architecture](#architecture)
- [The app proxy](#the-app-proxy)
- [Data model](#data-model)
- [Project layout](#project-layout)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Deployment](#deployment)
- [Known limitations](#known-limitations)

---

## What it does

Furniture, decor and other "will it fit?" products sell better when shoppers can turn them around and see them at real size. ShopXR lets a merchant:

- **Build product visualisers** in the Shopify admin: one 3D model (GLB, plus an optional USDZ) per variant, each with a colour or image swatch.
- **Show them on product pages** with an app block: rotate and zoom, switch variants, and toggle **dimension lines** in the merchant's metric or imperial unit.
- **Add a "See In Your Space" button** that opens the model in a modal and hands off to **AR on the shopper's phone** via a QR code (Android Scene Viewer, iOS AR Quick Look or WebXR).
- **Group visualisers into collection carousels** and place them on product pages or the home page.
- **Request new 3D models** or a **custom 3D configurator** from the ShopXR team without leaving the admin.

Models are stored in **Shopify Files**, so the app never hosts the 3D assets itself.

---

## Storefront: the theme app extension

<p align="center"><img src="docs/assets/storefront.svg" alt="The three theme blocks" width="100%"/></p>

`extensions/visualiser-theme-extension` adds three app blocks. Merchants place them in the theme editor; each one calls the [app proxy](#the-app-proxy) for its data and renders it with Google's [`<model-viewer>`](https://modelviewer.dev/).

| Block | Templates | What the shopper sees | Block settings |
|---|---|---|---|
| **Product Visualiser** | product | The visualiser connected to this product: variant dropdown with colour or image swatches, metric/imperial unit select, a **dimensions** toggle that draws hotspot dots and measurement lines on the model's bounding box, a help modal, and a "Powered by ShopXR" footer. | Width, height, padding top/bottom |
| **Collection Visualiser** | any | A carousel of the product visualisers in the collection visualiser assigned to this page (a product page or the home page). | Width, height, padding top/bottom |
| **Trigger Button** | product | A **See In Your Space** button. It opens a modal with the 3D model and a variant dropdown; the modal's own AR button shows a QR code for the phone. | Background colour (`#B2E0E1`), text colour (`#3E3E3E`), corner radius, font (7 choices), font size scale |

Shared markup (the model-viewer element, dimension hotspots, help modal, carousel) lives in `snippets/visualiser-base.liquid`. On load, each block also fetches `?type=defaults` to pick up the shop's [general settings](#the-admin-app): default units, decimal places, button colours and whether to show branding.

---

## Augmented reality

<p align="center"><img src="docs/assets/ar-flow.svg" alt="AR flow from product page to phone" width="100%"/></p>

1. The shopper taps **See In Your Space** (Trigger Button block).
2. A modal shows the model; the shopper picks a variant.
3. The modal's AR button base64-encodes the variant's GLB URL into `/apps/proxy?type=ar-viewer&model=…` and shows it as a QR code (image from `quickchart.io`).
4. Scanning it on a phone opens a **standalone HTML page served by the app proxy**: a full-screen `<model-viewer ar ar-modes="scene-viewer webxr quick-look">` with a **View in Your Space** button.

What that button opens depends on the device:

| Device | AR viewer |
|---|---|
| Android | Google **Scene Viewer** |
| iPhone / iPad | **AR Quick Look** (model-viewer converts the GLB to USDZ on the fly) |
| Other WebXR browsers | A **WebXR** session |
| No AR support | The button dims and the page shows "AR is not supported on this device or browser" |

The Trigger Button block also still handles an older deep link format, `?ar=true&model=…` on the product page: iOS gets a tap-to-launch Quick Look screen and Android is sent straight to Scene Viewer with an `intent://` URL.

---

## The admin app

<p align="center"><img src="docs/assets/admin.svg" alt="Product visualiser editor" width="100%"/></p>

An embedded React Router app using App Bridge and **Polaris web components** (`<s-page>`, `<s-section>`, …). The tab bar comes from `SEGMENT_OPTIONS` in `app/constants`, and `/app` redirects to Product Visualisers.

| Page | Route | What it does |
|---|---|---|
| **Product Visualisers** | `app.product-visualisers`, `app.create-product-visualiser`, `app.product-visualiser.$id` | List, create and edit visualisers. The editor has name, measurement units, **variants**, connected products, status, thumbnail and a live preview. Creating one is refused with "Maximum Visualisers Limit Reached" once the plan's limit is hit. |
| **Collection Visualisers** | `app.collection-visualisers`, `app.create-collection-visualiser`, `app.collection-visualiser.$id` | Pick product visualisers for a carousel and the pages that show it ("Display On Website Pages": product pages or the standalone home page). |
| **Create 3D Models** | `app.create-3d-models` | A request form (name, email, phone, products, message). It emails the ShopXR team ("ShopXR 3D New Model Request") through Resend. |
| **Plans** | `app.plans` | The four pricing cards, plan changes, and a form to request a **custom 3D product configurator**. |
| **Settings** | `app.settings` | Default metric, imperial and decimal units; trigger button background and text colours; the **Display Branding** switch (only takes effect on the Advanced plan). |

**Variants.** Each variant has a name, an icon (an uploaded image or a picked colour), a required **GLB** and an optional **USDZ**. They are reordered by drag and drop (dnd-kit).

**Uploads.** Files go straight to **Shopify Files**: the app calls `stagedUploadsCreate`, uploads the file to the staged target, then registers it with `fileCreate` (jpg, png, webp, glb, gltf, usdz, bin). Only the Shopify file ID and CDN URL are stored in Postgres.

**Status.** A visualiser is Active, Draft or Archived. A fourth status, **Disabled**, is set by the app when a plan change removes it, and those rows are hidden from the admin list. The storefront only serves Active visualisers.

---

## Plans and billing

<p align="center"><img src="docs/assets/plans.svg" alt="Plans" width="100%"/></p>

Plans are Shopify **recurring app subscriptions** (`BillingInterval.Every30Days`, USD), configured in `app/shopify.server.ts` from `planDetails` in `app/constants`.

| Plan | Price / 30 days | Product visualisers | ShopXR branding |
|---|---|---|---|
| Starter | Free | 1 | Shown |
| Basic | $6 | 10 | Shown |
| Pro (Most Popular) | $15 | 50 | Shown |
| Advanced | $39 | Unlimited | Can be removed |

- `getVisualiserSkuLimit(plan)` reads the limit from the plan's first feature line ("Up to N…" or "Unlimited"). `createProductVisualiser` checks it before inserting.
- **Changing plan** opens a "Remove Product Visualisers" modal. The visualisers the merchant picks are set to **Disabled** (not deleted), then the app requests the new subscription, or cancels it when moving to Starter.

---

## Architecture

<p align="center"><img src="docs/assets/architecture.svg" alt="Architecture" width="100%"/></p>

- **One React Router 7 server** on Fly.io (region `sin`) serves the embedded admin, the app proxy and the webhooks.
- **PostgreSQL via Prisma** stores sessions and every visualiser record. `npm run setup` runs `prisma generate && prisma migrate deploy` on start.
- **Shopify Files** holds the models, icons and thumbnails.
- **Resend** sends the two request emails to ShopXR. A SendGrid sender is also in `app/api/sendgrid` but isn't wired in.
- **Webhooks:** `app/uninstalled` (deletes the shop's sessions) and `app/scopes_update`.
- **Scopes:** `read_files, read_products, write_app_proxy, write_files, write_products, write_themes`.

---

## The app proxy

Shopify forwards `https://<store>/apps/proxy/*` to `/app/proxy`. The route (`app/routes/app.proxy/route.ts`) authenticates with `authenticate.public.appProxy` and switches on the query string:

| Request | Returns |
|---|---|
| `?type=defaults` | The shop's general settings: units, decimals, button colours, branding |
| `?type=ar-viewer&model=<base64 URL>` | The standalone AR HTML page described [above](#augmented-reality). It returns 400 if `model` is missing or not valid base64. |
| `?blockID=…&productID=…` | The Active product visualiser connected to that product, with its variants and file URLs |
| `?blockID=…&pageID=…` | The Active collection visualiser assigned to that page, with its Active product visualisers |

---

## Data model

<p align="center"><img src="docs/assets/data-model.svg" alt="Data model" width="100%"/></p>

| Model | Purpose |
|---|---|
| `ProductVisualiser` | One 3D product: name, units, status, thumbnail |
| `Variant` | One model per colour or finish: icon (colour or image file), GLB file, optional USDZ file |
| `File` | A Shopify Files reference (GID and CDN URL), used for icons, thumbnails, GLBs and USDZs |
| `ConnectedProduct` | Which Shopify products show a visualiser (composite key: product ID + visualiser ID) |
| `CollectionVisualiser` | A named, status-tracked carousel |
| `CollectionVisualisersOnProductVisualisers` | Join table between collections and product visualisers |
| `PageSettings` | A product page or the home page that shows a collection visualiser (`type`: `product` or `page`) |
| `GeneralSettings` | One row per shop: default units, decimals (0–3), button colours, branding |
| `Session` | Shopify sessions (Prisma session storage) |

Migrations in `prisma/migrations`:

- `20260113131539_init_tables`
- `20260327233336_add_shop_to_connected_products`: adds `shop` to `ConnectedProduct` so product lookups are scoped per store.

---

## Project layout

```
app/
  routes/
    app.product-visualisers/  app.product-visualiser.$id/  app.create-product-visualiser/
    app.collection-visualisers/  app.collection-visualiser.$id/  app.create-collection-visualiser/
    app.create-3d-models/  app.plans/  app.settings/
    app.proxy/                  # storefront data + standalone AR page
    webhooks.app.uninstalled/  webhooks.app.scopes_update/
  api/                          # *.server.ts: Prisma + Admin GraphQL (visualisers, files, pages, settings, billing, proxy)
    resend/  sendgrid/          # request emails
  components/                   # product-visualiser, collection-visualiser, variant, pricing, common (ModelViewer…)
  constants/  models/  utils/
  shopify.server.ts             # app config, billing plans, Prisma session storage
extensions/
  visualiser-theme-extension/
    blocks/                     # product_visualiser, collection_visualiser, trigger_button (.liquid)
    snippets/visualiser-base.liquid
    assets/                     # CSS, AR icon, ShopXR logo
prisma/schema.prisma  prisma/migrations/
docs/assets/                    # README visuals
fly.toml  Dockerfile  .github/workflows/fly.yml
```

---

## Getting started

**Prerequisites:** Node 20.10+, the [Shopify CLI](https://shopify.dev/docs/apps/tools/cli), a Partner account with a development store, and a Postgres database.

```bash
npm install
# put the variables below in .env
npx prisma migrate dev        # create the tables
npm run dev                   # shopify app dev: tunnel, app + theme extension
```

Then, in the dev store:

1. Open the app and create a product visualiser: add variants with GLB files and connect a product.
2. In the theme editor, add the **Product Visualiser** and **Trigger Button** blocks to the product template.
3. Open the product page, toggle dimensions, and scan the QR code with a phone to try AR.

| Script | Does |
|---|---|
| `npm run dev` | `shopify app dev` |
| `npm run build` / `npm start` | Build and serve the production bundle |
| `npm run setup` | `prisma generate && prisma migrate deploy` |
| `npm run deploy` | `shopify app deploy` (app config and theme extension) |
| `npm run typecheck` / `npm run lint` | Types and ESLint |

---

## Environment variables

| Variable | Used for |
|---|---|
| `SHOPIFY_API_KEY`, `SHOPIFY_API_SECRET` | App credentials |
| `SHOPIFY_APP_URL` | Public app URL |
| `SCOPES` | Access scopes |
| `SHOP_CUSTOM_DOMAIN` | Optional custom shop domain |
| `DATABASE_URL` | Postgres connection string |
| `RESEND_API_KEY` | Request emails |
| `SENDGRID_API_KEY` | Alternative sender (not used by default) |
| `NODE_ENV` | `production` on Fly |

---

## Deployment

- **Server:** `.github/workflows/fly.yml` runs `flyctl deploy` on every push to `main`. `fly.toml` sets region `sin`, a 1 GB machine and scale-to-zero (`min_machines_running = 0`). The Docker image runs `npm run docker-start`, which migrates the database and then starts the server.
- **Extension and app config:** `npm run deploy` (Shopify CLI) publishes the theme extension and `shopify.app.toml`, including the app proxy (`/apps/proxy`) and webhooks.

---

## Known limitations

- **Billing is always in test mode.** `billing.request` is called with `isTest: true`, so real charges are never created. Make it environment-driven before taking payments.
- **Plan changes disable visualisers before the charge is approved.** If the merchant declines the new subscription, the visualisers they picked stay Disabled.
- **The USDZ file isn't used on the storefront.** The AR page passes only the GLB, and iOS Quick Look uses model-viewer's GLB-to-USDZ conversion. Passing the stored USDZ as `ios-src` would give iOS the hand-made file.
- **AR always goes through a QR code**, even when the shopper is already on a phone. Detecting mobile in the modal and calling `activateAR()` directly would remove a step.
- **Scale-to-zero on Fly** means the first storefront request after idle can be slow (cold start).
- The QR image comes from the third-party `quickchart.io` service.

---

<p align="center">Built by <a href="https://github.com/Eesha-Shahid">Eesha Shahid</a> for <a href="https://shopxr.org">ShopXR</a>.</p>
