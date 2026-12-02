# GlideScopeLabs

Independent ServiceNow scripts, assessments, reports, and practical tools by Phillip Le-Roy.

## Website

This is a buildless static website. Deploy the `dist/` directory to a static host. All assets use relative paths, including for GitHub Pages project sites.

Local preview:

```sh
python3 -m http.server 8765 --directory dist
```

Open http://localhost:8765.

## Checks

```sh
node tests/checkout.test.cjs
```

## Gumroad

The checkout links to the published CSDM Assessment Package at https://glidescopelabs.gumroad.com/l/kaxdzk. Pricing and file delivery are managed on Gumroad; no temporary test price is hard-coded on this site.

In `dist/product-config.js`, `saleReady: true` enables the published product link. Set it to `false` to disable the purchase button. Before promoting sales, confirm price, files, licensing, seller onboarding, and a successful Gumroad test purchase. Invalid or missing configuration keeps the coming-soon view. No API credentials are required for hosted checkout.

Never commit private paid downloads, credentials, bank details, or identity documents. Gumroad should deliver purchased files.

## Editing

- `dist/index.html`: copy, product listing, and personal introduction.
- `dist/styles.css`: layout and responsive styles.
- `dist/assets/`: public brand assets.
- `dist/product-config.js`: purchase availability and Gumroad link.
- `dist/checkout.js`: destination validation.
- `dist/app.js`: purchase link rendering.

The original private preview remains at https://glidescopelabs.pdlroy.chatgpt.site. GitHub changes do not automatically update that separate deployment.

GlideScopeLabs is independent and is not affiliated with or endorsed by ServiceNow. Other employer and client names are intentionally excluded.

## GitHub Pages deployment

GitHub Pages is enabled for this public repository at https://phillipleroy.github.io/glidescopelabs/.

The workflow at `.github/workflows/pages.yml` tests checkout behavior and publishes only `dist/` on pushes to `main`. It can also be run manually from the Actions tab. Deployment status is visible in GitHub Actions; a successful run is required for changes to appear live.
