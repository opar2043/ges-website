# German Engine Specialists

Home page and vehicle model pages for a UK network of German engine specialists (BMW, Mercedes-Benz, Audi and Volkswagen).

Built with Next.js, React, TypeScript and Tailwind CSS. Animations use Motion (Framer Motion) and live in `components/motion/kit.tsx`.

## Run

```bash
npm install
npm run dev                  # development, http://localhost:3000
npm run build && npm start   # production: use this to judge speed
```

For production, copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` before building.

Other commands: `npm run lint`, `npm run typecheck`, and `npm run images` (run it after replacing a picture).

## Folders

| Path | Contents |
|---|---|
| `app/` | Pages and global styles |
| `components/` | Page sections, forms and shared parts |
| `data/` | All text, prices, vehicles and FAQs: edit content here |
| `lib/` | Form handling, validation and SEO data |
| `public/images/` | Pictures |

## Before launch

- [ ] Replace the temporary pictures in `public/images`, keeping the file names, then run `npm run images`
- [ ] Replace the redrawn brand badges in `components/ui/BrandLogo.tsx` with official files
- [ ] Confirm prices in `data/engines.ts`, then remove the "Sample Data" labels
- [ ] Add the four missing answers in `data/faqs.ts`
- [ ] Connect the quote form in `lib/submit-quote.ts` (it sends nothing yet)
- [ ] Set the phone number in `data/site.ts`
- [ ] Set `CONTENT_APPROVED` to `true` in `data/site.ts`, and `verified: true` for each approved model in `data/vehicles.ts`. Until then, search engines are blocked
