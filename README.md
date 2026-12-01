# Barrios Fiesta Coffee: storefront

ITMGT 45.03 · Individual Finals · Rynne Daven Barrios

## What it is

A three-screen storefront for **Barrios Fiesta Coffee**, my group's business: Spanish lattes for Ateneans, flavored by real ingredients from across the Philippines. Each latte is named after the place its flavor comes from (Baguio strawberry, Batangas barako with a batirol-whisked tablea, Davao durian...).

The site runs on React loaded from a CDN (no build step, no npm) and reads live rows from my own Supabase database.

| Screen | Address | What it shows |
| --- | --- | --- |
| Home | `#/` | The one-line value proposition, 3 featured lattes, a way into Browse |
| List | `#/browse` | All lattes, narrowed by a **search box** (`name=ilike.*...*`) and **region buttons** (`category=eq....`) |
| Detail | `#/product/<id>` | One latte by its id, with a "Latte not found" screen for a wrong id |

Every screen that fetches shows four states: **Loading**, **Empty**, **Error** (with a Retry button that re-runs the request) and **Ready**.

## How to run it

1. Copy `config.example.js` to `config.js` and fill in your Supabase Project URL and **publishable** key. `config.js` is in `.gitignore`.
2. In Supabase > SQL Editor, run `db/schema.sql`, then `db/seed.sql`.
3. Serve the folder over HTTP (double-clicking `index.html` gives a blank page). Use one of:
   - `node serve.mjs` (included, no install needed)
   - VS Code Live Server
   - `python3 -m http.server 3000`
4. Open `http://localhost:3000`.

## Architecture (MVVM)

| Layer | File | Job |
| --- | --- | --- |
| Model | `CatalogModel.js` | The only file that talks to Supabase (`fetch` + the `apikey` header) |
| ViewModel | `CatalogViewModel.js` | State, the four states, the computed field, actions. Used as hooks: `useHome`, `useCatalog`, `useProductDetail` |
| View | `Home.js`, `Catalog.js`, `ProductDetail.js`, `Shared.js` | JSX that draws one state. No `fetch`, no state, no rules |
| App shell | `index.html`, `Router.js` | Loads the scripts, connects each screen to its hook, reads the `#/` address |

**Computed field:** `availability`, made by `availabilityOf(stock)` in `CatalogViewModel.js`. It turns `stock` into a badge: `Sold out` (0), `Only N left` (1 to 4) or `In stock`. It is not a column in the table and not calculated in the JSX.

## Tables

| Table | Purpose | Browser access |
| --- | --- | --- |
| `products` | 8 lattes: sku, name, category (luzon / visayas / mindanao), description, price, stock, image_url | RLS on, read policy + `grant select` for `anon` |
| `orders` | One row per purchase (empty until the Finals) | RLS on, **no** policy, so nobody can read it |
| `order_items` | Lattes inside each order (empty until the Finals) | RLS on, **no** policy |

The seed includes one **sold-out** row (Davao Durian, stock 0, out of season) and one **low-stock** row (Guimaras Mango, stock 3).

## Security

- The browser only ever sees the **publishable** key. Row Level Security is the boundary, not hiding the key.
- The secret key is never used in this project.

## Known limitations

- No cart or checkout yet. `orders` and `order_items` stay empty.
- Product photos are stored in the `images/` folder and linked by `image_url`, so they only load when the site is served from this folder.
- Babel translates the JSX in the browser on every load, so the first paint is slower than a built site, and the Console shows Babel's expected "in-browser transformer" warning.
- The search and the region choice are not saved in the address, so a page refresh resets them.
- Free Supabase projects pause after about a week without use. Wake the project before grading.
