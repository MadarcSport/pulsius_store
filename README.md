# Pulsius Store

The storefront uses Next.js App Router, React, and TypeScript.

```sh
npm install
npm run dev
```

Open http://localhost:3000. Use `npm run build` to create a production build and
`npm start` to serve it.

The root layout and storefront page are in `src/app`. Edit the product catalog
in `src/products.ts`, including descriptions, prices, images, and whether to
show the Add to cart button. Product cards handle thumbnail selection in
`src/product-card.tsx`. The cart button supports an `onClick` callback.

Place local storefront assets in `public/img` and reference them with `/img/...`
URLs. A product can provide a WebM video as `loopImage` to play automatically while its
default thumbnail is selected; the product loops include fades to and from
their default still images. The still image is shown when reduced motion is
enabled or the video cannot be loaded.
