# Yin Yoga Bali — website

Next.js 16 (App Router) · Tailwind CSS v4 · GSAP + ScrollTrigger · Lenis · Motion

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Editing content

All copy, prices and dates live in typed files — no page code needs to change.

| File | What it holds |
|---|---|
| `src/content/site.ts` | Contact details, navigation, stats, badges, videos |
| `src/content/courses.ts` | 50/100, 200, 300 hour courses — facts, curriculum, schedule, **batches & fees** |
| `src/content/retreats.ts` | Retreats — highlights, packages, **dates** |
| `src/content/people.ts` | Teachers and testimonials |
| `src/content/faqs.ts` | FAQ page (and the featured subset) |
| `src/content/policy.ts` | Refund policy, PayPal link, bank details |
| `src/content/blog/posts.json` | Blog posts (imported from WordPress) |

Past batches are hidden automatically (Bali time). Pages with dates revalidate daily; when a
course has no future batch it shows "New dates announced soon". Add next year's dates to
`batchGroups` / `dates`.

## Scripts

- `npm run fetch-assets` — re-downloads original photos & fonts from yinyogabali.com, converts HEIC → JPG.
- `npm run import-blog` — re-imports all posts from the WordPress REST API. This overwrites the hand edits in `src/content/blog/posts.json` (first-person copy, alt text, removed `<br>` breaks), so re-apply them after an import.

## Forms

There is no backend: Apply, Contact and the e-book form open a pre-filled WhatsApp message
or email. To collect sign-ups automatically, replace `onSubmit` in
`src/components/ui/EbookForm.tsx` with a newsletter API call.

## Notes

- Every WordPress URL is preserved (`trailingSlash: true`); `/sitemap_index.xml` redirects to `/sitemap.xml`.
- Canela Light is a commercial typeface — confirm the web licence covers this site.
- Design tokens and rules: `src/app/globals.css` and `design-system/yin-yoga-bali/MASTER.md`.
