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

The checkout integration is prepared but sales are disabled. The seller profile is https://glidescopelabs.gumroad.com.

In `dist/product-config.js`, keep `saleReady: false` until the real product is ready. Set `gumroadUrl` to the verified HTTPS Gumroad `/l/` product URL and enable `saleReady` only after confirming price, files, licensing, seller onboarding, and a successful Gumroad test purchase. Invalid or missing configuration keeps the coming-soon view. No API credentials are required for hosted checkout.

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

A manual deployment workflow is prepared at `.github/workflows/pages.yml`. It tests the checkout and publishes only `dist/`.

Pages activation is pending: GitHub rejected setup because the current account plan does not support Pages for this private repository. Keep the repository private until the owner chooses either a supporting plan or public source visibility. After Pages is enabled with GitHub Actions as its source, run the workflow from the Actions tab. Expected project address: https://phillipleroy.github.io/glidescopelabs/ (not live until deployment succeeds).
