# Odyssey Outings

Marketing site for Odyssey Outings, a London travel studio that plans private journeys and handles the visa paperwork that goes with them.

## Stack

- React 19, React Router 7 (data router, lazy routes), TypeScript 6
- Vite 8, Tailwind CSS 4
- [shadcn/ui](https://ui.shadcn.com) components on Radix, in `src/components/ui` (add more with `npx shadcn@latest add <name>`)
- react-hook-form for the enquiry form
- Self-hosted fonts via Fontsource: Noto Serif Display (display), Hanken Grotesk (body), Spline Sans Mono (times and data), Mrs Saint Delafield (signature)

## Scripts

```sh
npm install
npm run dev      # local dev server
npm run build    # type-check and production build
npm run lint
npm run preview  # serve the production build
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/destinations` | All destinations, filterable with `?kind=city`, `coast` or `wild` |
| `/destinations/:slug` | Destination detail: film, facts, sample itinerary, stays |
| `/services` | Services, visa concierge and process |
| `/about-us` | Story and the CEO's letter |
| `/faqs` | FAQs |
| `/enquire` | Enquiry form; `?destination=<slug>` pre-selects a destination |

## Where things live

- `src/index.css`: colour tokens, type scale (`type-display-*`, `type-label`, `type-data`, `type-lede`) and the `page-gutter` container
- `src/data/destinations.ts`: destination copy, itineraries, time zones and media paths
- `src/data/studio.ts`: phone, email, address, navigation and social links
- `src/components/Seal.tsx`: the generated guilloché seal used across the site
- `src/components/DestinationCard.tsx`: card with the hover video preview

## Before launch

- **Placeholders:** the CEO's name, portrait and letter (`FounderLetter.tsx`), the phone number (an Ofcom drama number), the address and the social links (`src/data/studio.ts`) are all placeholders.
- **Enquiries go nowhere yet:** the form shows a confirmation but doesn't send anything. Connect it to a backend or CRM where the `TODO` is in `src/pages/Enquire/index.tsx`.
- **Check the facts:** have someone check the entry and visa notes on each destination against current rules.

## Media

Destination clips and posters in `public/media/destinations` are from [Mixkit](https://mixkit.co) under the Mixkit Stock Video Free License (free for commercial use, no attribution required). They are Mixkit's 720p encodes. Re-encoding them to six-second clips would cut the ~35 MB total by roughly 80%:

```sh
ffmpeg -i in.mp4 -t 6 -an -vf "scale=960:-2" -c:v libx264 -crf 26 -preset slow -movflags +faststart out.mp4
```
