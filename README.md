# Lovish Makeovers

A responsive website for **Lovish Makeovers**, a unisex salon in Garhdiwala, Punjab.

## Website

https://harshet-max.github.io/Lovish-Makeovers/

## Services and starting prices

- Haircut — from ₹100
- Beard trim — from ₹80
- Facial — from ₹100
- Hair colour — from ₹300
- Bridal makeup — from ₹5,000

Prices are starting prices and may vary by service requirements. Customers should confirm the final quote with the salon.

## Offers

The website includes enquiry cards for combo deals, wedding packages and limited-time offers. Ask the salon to confirm current prices, availability and package details.

## Contact

- Phone / WhatsApp: +91 62845 19912
- Instagram: [@lovish_makeovers](https://www.instagram.com/lovish_makeovers)
- Location: PQW5+7XJ, Garhdiwala Koi Road, Garhdiwala, Punjab 144207
- Hours: Daily, 9:00 am–7:00 pm

## Project files

- `index.html` — website content, styling, SEO metadata and contact links
- `*.jpg` — salon, team and service photography
- `icon-512.png`, `apple-touch-icon.png` — browser and home-screen icons
- `og.jpg` — social sharing image
- `robots.txt`, `sitemap.xml` — search-engine discovery
- `tests/` — automated HTML and browser checks
- `scripts/optimize-images.mjs` — reproducible WebP image conversion

## Local checks

Requires Node.js 20 or newer.

```sh
npm install
npm test
npx playwright install chromium
npm run test:browser
```

To run the complete checks:

```sh
npm run test:all
```

To create WebP copies of source photos:

```sh
npm run optimize:images
```

The optimizer creates WebP copies without deleting originals. Update image references and verify visual quality before replacing source images in production.

## Deployment

The site is hosted on GitHub Pages. Only changes merged into the configured publishing branch affect the live website. This maintenance proposal is intentionally kept in a separate pull request for review.

## Analytics and customer reviews

No visitor-tracking or customer-review system is currently active. Reviews and the owner dashboard have been removed for now and can be reintroduced later after the salon's backend ownership and setup are confirmed.
