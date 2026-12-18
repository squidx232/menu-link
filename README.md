# MenuLink

Lightweight, bilingual (English / Arabic) QR menus with direct WhatsApp ordering for independent coffee shops, bakeries, and food trucks—built as static HTML/CSS/JS with zero monthly platform fees.

## Project Structure

- `index.html` — Storefront landing page with an embedded interactive menu preview and one-time pricing (`$79 Starter` / `$149 Pro`).
- `demo/index.html` — Mobile-first bilingual QR menu with live search, category tabs, cart drawer, Dine-in / Pickup / Delivery WhatsApp order builder, copy-order fallback, and printable table tent QR card (`?qr=1`).
- `demo/menu-data.js` — Single data file controlling brand details, currency, categories, menu items, dietary tags, and local photography.
- `assets/images/` — Verified Creative Commons food and coffee photography (`CREDITS.md`).
- `CNAME` — Custom domain configuration for `themenulink.net`.

## Live URLs (GitHub Pages)

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch** → `main` → `/ (root)` → **Save**.
3. Under **Custom domain**, enter `themenulink.net` → **Save** and enable **Enforce HTTPS**.
4. Live URLs:
   - Storefront: `https://themenulink.net/`
   - Live QR Menu Demo: `https://themenulink.net/demo/`
