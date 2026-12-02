# Soak Up the World

Travel-themed candle shop: stock candles, custom candles, Holiday Around the World,
custom batches, travel advice, and About. Built with Next.js; orders and form
messages arrive by email. No online payment.

## How to change things

Almost everything you'll want to edit is in just three folders.

| I want to change… | Edit this file |
| --- | --- |
| **Colors** (background, gold, text…) | `src/theme/theme.css` — plain hex codes at the top |
| **Fonts** (there are exactly two) | `src/theme/fonts.ts` — swap the font name + weights |
| **Pictures** (logo, photos, labels) | `src/content/images.ts` (drop files in `public/images/`) |
| **Business name, email, menu, wax, burn times** | `src/content/site.ts` |
| **Home page text** | `src/content/home.ts` |
| **Stock candles** (names, scents, prices) | `src/content/candles.ts` |
| **Holiday candles** | `src/content/holiday.ts` |
| **Custom candle scents, colors, containers, prices** | `src/content/options.ts` |
| **Custom batches page text + form choices** | `src/content/batches.ts` |
| **Travel advice text + the destination list** | `src/content/travel.ts` |
| **About page** | `src/content/about.ts` |

Everything in `src/content/` is plain text in quotes — change the words between the
quotes and save. Don't remove the commas, quotes, or brackets around them.

### Changing a color
Open `src/theme/theme.css` and change a hex code, e.g. `--color-primary: #d4af37;`
(the gold). Every button, link, and accent updates. Each line has a comment saying what it controls.

### Changing a font
Open `src/theme/fonts.ts`. Replace the font name in the `import` line and in the
call below it with any [Google Font](https://fonts.google.com) (spaces become
underscores: `Playfair Display` → `Playfair_Display`), and list the weights you
want. Two fonts only: `display` (headings) and `body` (everything else).

### Changing a picture
1. Copy the new image into `public/images/`.
2. In `src/content/images.ts`, change the `src` file name and the `alt` description.

Each candle has a photo slot there set to `null`; until you fill it in, a drawn
placeholder candle is shown. Put `{ src: "/images/your-photo.jpg", alt: "…" }` to use a real photo.

### Adding a destination to Travel advice
Add a line to `destinations` in `src/content/travel.ts`.

## Still to confirm before launch

- [ ] Custom candle prices (`src/content/options.ts`) — placeholders
- [ ] Holiday candle price and wax colors (`src/content/holiday.ts`) — placeholders
- [ ] About page text (`src/content/about.ts`) — draft
- [ ] Real product photos (`src/content/images.ts`)
- [ ] The labels say "Frasier Fir", "Vanillekpferl" and "St. Lucia, Sweden" — worth a check

## Email setup (so forms and orders reach you)

Orders, custom-batch requests and travel questions are emailed to you through
[Resend](https://resend.com). Set these on your host (Vercel/Netlify →
Environment Variables), or in `.env.local` when running on your computer:

```
RESEND_API_KEY=         # from your Resend account
ORDER_EMAIL=soakuptheworld@yahoo.com
ORDER_FROM_EMAIL=       # a sender on your domain verified in Resend, e.g. orders@soakuptheworld.com
```

If the key is missing, the live site shows visitors an error telling them to
email you directly — it never pretends a message was sent.

## Running it on your computer (optional)

```bash
npm install
npm run dev
```

Needs Node 20 or newer.
