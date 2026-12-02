# Είμαι τόσο περήφανος για σένα (Proud of You) 🧸🌹

A cute, mobile-first, single-page website (Vite + React + Tailwind CSS) in romantic Greek, with
teddy bears, roses, sparkles and hearts, all drawn as inline SVG/CSS (no image files to break).

## Edit the text

**Everything you read on the page lives in one file: `src/content.js`.**

1. Replace the two placeholders at the top:
   - `HER_NAME = '[Όνομα Κοπέλας]'`
   - `YOUR_NAME = '[Το Όνομά Σου]'`
2. Tweak the hero text, the love letter, the 15 messages (`QUOTES`), the 4 flip cards (`REASONS`) and the footer.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs to dist/
npm run preview  # serve the production build
```

## Deploy on Render (Static Site)

1. Push this project to a GitHub/GitLab repo.
2. In Render: **New +** -> **Static Site**, pick the repo.
3. **Build Command:** `npm install && npm run build`
4. **Publish Directory:** `dist`
5. (Optional, for SPA routing) under **Redirects/Rewrites** add: Source `/*` -> Destination `/index.html` -> Action **Rewrite**.
6. Click **Create Static Site**. Done.

## Deploy on Vercel

`vercel.json` already contains the SPA rewrite. Import the repo on Vercel, framework preset **Vite**
(build command `npm run build`, output directory `dist`), and deploy.

## Fonts

Loaded from Google Fonts with the Greek subset: Playpen Sans (cute handwritten headings), Comfortaa (rounded
display) and Manrope (body). `<html lang="el">` is set in `index.html`.
