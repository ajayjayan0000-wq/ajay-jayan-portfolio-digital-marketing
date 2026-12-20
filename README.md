# Ajay Jayan — Portfolio website

Vite + React single-page site. Every fact on the site comes from `src/content/`.

## Run it

```bash
npm install
npm run dev       # local development at http://localhost:5173
npm run build     # production build into dist/
npm run preview   # serve the production build at http://localhost:4173
```

Node 20 or newer.

## Where to change things

| What | File |
|---|---|
| Name, summary, highlights, principles, education | `src/content/profile.js` |
| Jobs | `src/content/experience.js` |
| Services | `src/content/expertise.js` |
| Clients / case studies (Work page) | `src/content/caseStudies.js` |
| Certificates | `src/content/certifications.js` |
| Email, WhatsApp, LinkedIn, contact paths | `src/content/contact.js` |
| Page titles and descriptions, domain | `src/content/site.js` |
| Colours, type scale, spacing | `src/styles/index.css` |

### Adding a client
1. Put the logo in `public/images/clients/<slug>.webp` (about 320 px wide).
2. Put campaign images in `public/images/work/` as `<name>-480.webp` and `<name>-960.webp`,
   videos in `public/video/` (with a `<name>-poster.webp` frame in `public/images/work/`).
3. Add an entry to `src/content/caseStudies.js` (copy the `example-client` entry).
   Only entries with `confirmed: true` appear on the live site. `roles` and `results`
   stay hidden while they are empty.

### Adding a certificate image
Export the certificate as WebP into `public/images/certificates/` at two widths
(640 and 1600) and point the entry in `src/content/certifications.js` at it.

## Before going live — placeholders to replace

- **Share image:** `public/images/og/share.jpg` (1200 × 630) is a labelled placeholder.
- **Portrait:** About page shows a `PORTRAIT.JPG` placeholder.
- **IPCS Global certificate** is a placeholder.

## Hosting

Live on GitHub Pages: https://ajayjayan0000-wq.github.io/ajay-jayan-portfolio-digital-marketing/

- `main` holds the source. The `gh-pages` branch holds the built site (the contents of `dist/`
  plus an empty `.nojekyll`). To update the site, run `npm run build` and push `dist/` to
  `gh-pages`.
- The build writes one HTML file per page, so direct links such as `/work` answer normally,
  and a `404.html` for everything else.
- **Moving to a custom domain, Vercel or Netlify:** replace the address above in
  `src/content/site.js`, `index.html`, `public/robots.txt` and `public/sitemap.xml`. The base
  path follows automatically. `vercel.json` and `public/_redirects` cover the other two hosts.

## Contact form

The form validates in the browser and then opens the visitor's own email app with a
prefilled message (`mailto:`). Nothing is stored or sent by the site. To receive messages
directly, a form service (e.g. Formspree, Netlify Forms) can be added later.

## Look and colours

Colours, font sizes and spacing live in `src/styles/theme.css`. The Home page cards are in
`src/components/sections/CardDeck.jsx`, the floating pill in `src/components/layout/Dock.jsx`.

## Fonts

Funnel Display (headings) and Outfit (text) are self-hosted in `public/fonts/` (SIL Open Font
License, downloaded from Google Fonts) with size-matched fallbacks, so text doesn't jump
when the fonts load.

## Motion and accessibility

- Smooth scroll (Lenis) and animations (GSAP) load after first paint, on the visitor's
  first scroll/touch/mouse move, so they never slow the first view. They switch off
  completely for visitors who prefer reduced motion; all content is visible without them.
- The 3D "signal field" from the first design is not used in this layout, so no visitor
  downloads it. Its code is kept in `src/components/three/` in case it is wanted later.
