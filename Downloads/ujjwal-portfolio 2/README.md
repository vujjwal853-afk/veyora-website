# Ujjwal Vishwakarma — Video Editor Portfolio

A dark, cinematic portfolio built with **React 18 + Vite + Tailwind CSS 3**. No backend, no external CDNs
(fonts are self-hosted), and every piece of content lives in a few small data files.

## Run it locally

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
cd ujjwal-portfolio
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173).

```bash
npm run build      # production build → /dist
npm run preview    # preview the production build locally
```

## Make it yours

Everything you need to edit is in **`src/data/`** and **`public/media/`**.

| What | Where |
| --- | --- |
| Name, hero text, about text, email / Instagram / LinkedIn / WhatsApp | `src/data/site.js` |
| Projects (title, category, video, thumbnail) | `src/data/projects.js` |
| Editing skills | `src/data/skills.js` |
| Software list | `src/data/tools.js` |
| Workflow steps | `src/data/workflow.js` |
| Theme colours (black / white / grey) | `tailwind.config.js` → `colors` |

### Replace the placeholder videos

All placeholder clips are generated files in `public/media/`.

1. **Hero background loop** — replace `hero.mp4` + `hero.jpg`. Keep it short (6–15 s), silent, ideally under 8 MB.
2. **Showreel** — replace `showreel.mp4` + `showreel.jpg`.
3. **Projects** — copy your videos and thumbnails into `public/media/`, then edit the entries in
   `src/data/projects.js`. Set `orientation` to `'portrait'` (9:16 Reels) or `'landscape'` (16:9).
   Add as many projects as you like — the filter tabs use the `category` field.
4. **Portrait** — replace `portrait.svg` with your photo (`.jpg`/`.webp`), then update `media.portrait` in `site.js`.

**Video tips**

- Export as **MP4 / H.264** — it plays in every browser.
- Keep each preview under ~15 MB; use a 720p or 1080p export. Large files = slow site.
- Thumbnails (`poster`) should be `.jpg` or `.webp`, ~1280 px wide.
- Prefer hosting long videos on YouTube/Vimeo/Cloudflare Stream/Bunny and putting the direct `.mp4` URL in `video`.
  Full URLs work anywhere a path does.

### Contact form

By default the form opens the visitor's email app with the message pre-filled (it goes to `contact.email`).
For a real "send" button with no email app involved, create a free form endpoint at
[Formspree](https://formspree.io) (or Getform/Basin), paste its URL into `contact.formEndpoint` in `site.js`,
and the form will POST to it instead.

### Things marked ▸ PLACEHOLDER

Search the project for `PLACEHOLDER` — those are the spots that still need your real information:
contact links, project descriptions, and the last About paragraph. The software list contains
only the names you gave me; **delete any tool you don't actually use**. No skill levels or percentages are
shown anywhere, and there are no testimonials, client logos or invented experience.

## Deploying

`npm run build` creates a static site in `dist/` — upload it to Netlify, Vercel, Cloudflare Pages or GitHub Pages.
(For GitHub Pages under a sub-path, set `base: '/your-repo/'` in `vite.config.js` and prefix media paths accordingly.)

## Project structure

```
public/media/            placeholder videos, thumbnails, portrait  ← replace these
src/data/                all editable content
src/components/
  Navbar.jsx             sticky nav, active-section highlight, mobile menu
  Hero.jsx               background video, letterbox reveal, timecode HUD
  About.jsx · Skills.jsx · Tools.jsx · Workflow.jsx · Contact.jsx · Footer.jsx
  Showreel.jsx           custom player (play, seek, mute, full screen)
  Projects.jsx           filterable gallery with hover previews
  VideoModal.jsx         playback modal (Esc to close, ← → to browse)
  ui.jsx                 Reveal, MaskHeading, Button, Marquee, Timecode …
src/hooks/hooks.js       scroll / visibility hooks
```

Animations respect the visitor's “reduce motion” setting.
