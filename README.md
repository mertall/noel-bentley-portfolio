# Noël Bentley — portfolio

A single-page portfolio for Noël Bentley, program leader, community producer, and content strategist in Chicago. It is a static Vite + React site with no backend. The same `dist/` folder can be hosted on Vercel, Netlify, or GitHub Pages.

Facts on the page come from her résumé, plus verified public links for Café con Soul, Reparations Media, and her Fourteen East bylines.

## Run it

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

`npm run build` typechecks, then writes the site to `dist/`.

## Deploy

- **Vercel or Netlify:** set the framework to Vite, or use build command `npm run build` and publish directory `dist`. Netlify settings are also in `netlify.toml`.
- **GitHub Pages:** publish `dist/`. Asset paths are relative (`base: "./"` in `vite.config.ts`), so the build works in a project subfolder.

## Add a sample

Open slots are marked **Add link / sample**. When Noël sends a URL, set `href` on that slot in `src/content.ts`. The slot becomes a link. Leave `href` unset until then.

Still open:

- LinkedIn profile URL
- A Future Forward Rise360 or Coursera module
- A Future Forward curriculum or writing sample
- Café con Soul Instagram or behind-the-scenes stills
- An artist music video from n2b productions
- Reparations Media workshop, community-event, or social-growth photos
- A Demo Duck writing sample and a social video

The résumé lists two earlier DePaul titles — Early Engagement Coordinator, and Promotion and Outreach Assistant — without separate dates. Those dates can be added in `src/content.ts` if she wants each title on its own line.

## Do not add Our Underground Library media

Our Underground Library is licensed work. The page mentions it in text only. Do not add a link, embed, video, screenshot, or still for that project. Workshop photos and other Reparations Media samples are fine in the labeled slot.
