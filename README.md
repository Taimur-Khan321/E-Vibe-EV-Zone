# E-vibe EV Zone

Modern multi-page dealership site for **E-vibe EV Zone** (Kamra Road, Attock) — official **LD (Lal Din)** electric scooter dealer. Built with **Nuxt 4**.

## Quick start
##
```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run generate   # static hosting
npm run build      # Node server / Nitro
```

## Edit content (no redesign needed)

| What | File |
|------|------|
| Phone, WhatsApp, email, hours, Formspree | `app/data/business.ts` |
| Bike prices & specs | `app/data/bikes.ts` |
| FAQ | `app/data/faqs.ts` |
| Blog posts | `app/data/blog.ts` |
| Testimonials | `app/data/testimonials.ts` |
| EN / Urdu UI strings | `i18n/locales/en.json`, `ur.json` |

Set `whatsapp` to digits only (e.g. `923001234567`). Add a [Formspree](https://formspree.io) URL to `formEndpoint` for live inquiry emails; otherwise the form opens `mailto:`.

## Pages

Home · Bikes (+ detail) · Compare · Services · Gallery · About · FAQ · Blog · Contact

Extras: EMI calculator, petrol-vs-electric savings, floating WhatsApp, EN/اردو toggle, newsletter signup.
