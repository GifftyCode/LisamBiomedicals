# Lisam Biomedicals Website

Corporate and ecommerce site for Lisam Biomedicals: IVF equipment, consumables and media, embryologist training, consultation, lab setup, maintenance, import and export.

## Structure

- `web/` Next.js (App Router, TypeScript, Tailwind CSS) built as a static export
- `api/` PHP API for cart, Paystack payments, bookings and shipment tracking (added in a later phase)

## Local development

```bash
cd web
cp .env.example .env.local
npm install
npm run dev
```

## Production build

```bash
cd web
npm run build
```

Upload the contents of `web/out/` to `public_html` on the Namecheap cPanel account. The `.htaccess` file is included in the build.
