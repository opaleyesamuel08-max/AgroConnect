# AgroConnect 1.0

AgroConnect is a frontend portfolio project that models a Nigerian agricultural marketplace. It connects a sample produce catalogue with customer shopping tools and a farmer workspace for listings, stock and order management.

## Screenshots

[Desktop homepage](docs/agroconnect-desktop.jpg) · [Mobile homepage](docs/agroconnect-mobile.jpg)

## Problem and objectives

Small growers can face limited access to buyers, while customers may struggle to compare products, prices and availability. AgroConnect explores how a single storefront could make produce easier to discover and give growers a place to manage listings and fulfilment. The project demonstrates accessible UI design, responsive layouts, React state management, route-based navigation and browser persistence.

## Technology

- React and React DOM
- Vite and React Router
- CSS and SVG
- Browser LocalStorage
- Oxlint and a static Vercel deployment configuration

## Features

| Customer | Farmer | Content and support |
| --- | --- | --- |
| Category links, keyword search and price sorting | Demo farmer registration and role-based dashboard access | About AgroConnect |
| Product details, ratings, reviews and recommendations | Create, edit and delete catalogue listings | Eight searchable farming articles with categories and related reading |
| Wishlist, cart quantities and recently viewed history | Stock updates and low-stock and out-of-stock indicators | Searchable FAQ with native accordions |
| Demo checkout, order references, order search and status filters | Order status changes, including eligible cancellations | Validated contact form with local confirmation |
| Simulated tracking and profile editing | Sales and stock summaries based on demo data | Invalid-route handling, error fallback and action notifications |

## Customer workflow

1. Explore the marketplace or select a category from the homepage.
2. Open a product, save it to your wishlist or add it to the cart.
3. Register a demo customer account and check out using fictional delivery details.
4. Open **My Orders** to find your reference, location and simulated tracking stages.
5. Return to a product to leave or edit a review, and use **My Account** to update your profile.

## Farmer workflow

1. Choose **Become a Farmer** to open the sign-up form with the farmer role selected.
2. Use the dashboard to add or edit a product, manage stock and see low-stock indicators.
3. Open **Order Management** to advance a demo order or cancel it when allowed.
4. Review the **Sales Overview** to see demo order values, sold quantities and popular products.

The app keeps one demo account per browser profile. Use a separate profile if you want to try the other role while preserving the current account.

## Run locally

Use a Node.js version supported by the Vite version in this repository.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

Vite writes the production site to `dist/`. The included `vercel.json` uses the existing build command and SPA rewrite so that deep links such as `/product/1` load through React Router. Connect the repository to a Vercel project when ready to deploy. No backend or environment variables are required.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/App.jsx` | Routes, persistent application state and commerce actions |
| `src/components/` | Storefront, account, dashboard, content and support components |
| `src/data/` | Starter catalogue, article content and display helpers |
| `src/App.css`, `src/responsive.css`, `src/Release.css` | Existing layout styles and shared release styling |
| `public/market/` | Optimized local marketplace and catalogue images |
| `public/agroconnect-mark.svg` | Original AgroConnect logo mark and browser icon |

## Image sources

The immersive farming backdrop is an AI-generated 3D-style landscape. Desktop and mobile JPEGs live in `public/market/`. The backdrop is decorative and the hero animation respects reduced-motion settings.

- `public/market/` contains AI-generated photographic illustrations created with OpenAI’s built-in image generation tool. The marketplace scene and farmer portraits are fictional. The images were resized and saved as local JPEGs, including a smaller hero image for narrow displays.
- The original seed catalogue entries retain their existing Unsplash URLs in `src/data/products.js`. Those photos are produce illustrations and have no asserted Nigerian provenance. The original tomato and pepper listings display generated local equivalents. Farmer-supplied image URLs remain as entered.
- The AgroConnect field-and-sprout mark is an original SVG authored for this release.

<details>
<summary>Image generation prompts</summary>

- Landscape editorial photograph for a premium Nigerian agricultural marketplace homepage. Open-air produce market in southwestern Nigeria. Foreground Nigerian woman produce seller in a deep green patterned headwrap discussing ripe tomatoes with a Nigerian customer, market crates of red peppers and green plantains, warm late afternoon daylight, busy authentic open-sided market stalls softly out of focus. Candid, documentary texture, natural skin and hands, no signage or text, no watermarks. Subjects centered for responsive crop.
- A contact sheet of twelve distinct editorial photographs in exactly four equal columns and three equal rows, full-bleed edge-to-edge rectangular cells, no gutters, no text. All set in Nigeria, warm realistic editorial photography. Row 1: close-up red tomatoes; white beans and dry maize in bowls; green plantain bunch; healthy goats in a small farm paddock. Row 2: Nigerian woman farmer in a headwrap in vegetable field; Nigerian man farmer beside maize rows; Nigerian woman farmer with basket of leafy greens in farmland; close-up red peppers. Row 3: yam tubers; cassava roots; fresh whole okra pods; fresh Nigerian ugu fluted pumpkin leaves. Each subject centered in its respective cell, photographed independently, no crosses between cells.

- Create a cinematic ultra-detailed 16:9 3D environment background for AgroConnect, a high-end Nigerian agricultural marketplace website, no words. View across lush cultivated vegetable furrows in southwestern Nigeria with a winding red-earth path, tall plantain leaves in the near foreground along the right and left edges, low green hills, soft golden morning rays from high right, rich forest greens and dark emerald in lower half. A little distant farm shelter, hazy layered landscape; realistic PBR 3D render, sophisticated editorial art direction, believable tropical vegetation and soil detail, no UI, no logos, no borders, no people. Keep center midground composition open and softly lit for a website overlay, wide immersive wallpaper.

</details>

## Demonstration limits

- Account creation and sign-in are simulated in LocalStorage. There is no identity verification, password security or cross-device sync.
- Orders, payments, delivery tracking, reviews and business statistics are demonstration data. No money is collected and no food is shipped.
- The contact form confirms locally without saving messages or sending email.
- Plantain, yam, cassava, okra and ugu were added to the starter catalogue for new installations. Saved catalogues are loaded as-is, preserving farmer edits and deletions.
- Cancellations restore inventory only where checkout recorded a stock deduction. Old unmarked orders have no reliable deduction record, so cancelling them leaves stock as-is.

## Full-stack roadmap

- Secure authentication and server-enforced roles
- Persistent database and per-farmer catalogue ownership
- Transactional inventory reservations and order updates
- Moderated reviews and secure media uploads
- Payment and delivery integrations after the order workflow has production safeguards
- Automated cross-browser, accessibility and end-to-end test coverage
