# Unique Attar & Perfume Shop (HTML, CSS, JavaScript)

Open `index.html` in a browser. No build step or server needed.

## Files
- `js/data.js`       shop settings, products, categories, reviews (edit this first)
- `js/art.js`        placeholder bottle drawings
- `js/store.js`      cart and wishlist (localStorage)
- `js/components.js` header, footer, product card, icons
- `js/pages.js`      all pages
- `js/app.js`        routing, filters, popups, forms
- `css/style.css`    design and responsive rules

## Before going live
1. Logo: save it as `assets/logo.png`, then set `logo: 'assets/logo.png'` in `js/data.js`.
2. Photos: save to `assets/`, then set each product's `image`.
3. Replace sample prices, ratings, descriptions and reviews with real ones.
4. Fill in phone, email, address, hours and social links.
5. Write the shipping, returns, privacy and terms text (`help` in `js/pages.js`).
6. Connect forms and payment: search for `TODO (BACKEND)` in `js/app.js`.

## Notes
- 30ml and 100ml prices are calculated from the 50ml price (`SIZE_FACTOR` in `js/store.js`).
- Fonts load from Google Fonts; offline, system fonts are used.
- Icons are inline SVGs in the Lucide style.
