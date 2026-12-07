# Maher Aounallah — Portfolio

Personal portfolio of **Maher Aounallah**, Computer Science student at ISITCOM (University of Sousse) — AI, computer vision, React and Three.js.

![Screenshot of the portfolio](.github/screenshot.jpg)

## Features

- **3D avatar** in the hero: drag it to turn it all the way around; it turns towards the mouse cursor when idle.
- Interactive 3D tech-stack balls, rotating Earth and star field (React Three Fiber).
- Experience timeline, certifications, projects linked to their GitHub repositories, activities (hackathons), 3D creative work, downloadable documents and a video CV.
- Contact form (EmailJS, or the visitor's mail app when EmailJS is not configured).
- **AI assistant**: a chat button that answers visitors' questions about me, only from the site's own data (see [AI assistant](#ai-assistant)).
- Responsive, and respects the system "reduce motion" setting.

## Tech stack

React 18 · TypeScript · Vite · Tailwind CSS · Three.js / React Three Fiber / Drei · Framer Motion · EmailJS · Vercel serverless function + OpenRouter (AI assistant)

## Run it locally

```bash
npm install
npm run dev      # http://localhost:5173 (the AI assistant works here too, see below)
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Edit the content

All personal data lives in two files:

- `src/constants/profile.ts`: identity, internship, `documents`, `certifications`, `activities`, `creativeWorks` (section "Creative work") and `interests` (section "Interests")
- `src/constants/index.ts`: navigation, skills, experience timeline, projects
- **Projects** (`id="projects"`): each project can have `screenshots` in `public/projects/<name>/` (names in `public/projects/LISEZMOI.txt`). The first one is the card image, the others are thumbnails; a click opens the lightbox. Without screenshots the card shows the GitHub preview. `sourceCodeLink` is optional (no link = no GitHub button).

**Drafts.** With `npm run dev` everything is shown, including placeholders marked `[À COMPLÉTER : …]`, so you can see what is left to fill in. On the built site (`npm run build`), a card that still has a placeholder or whose file is missing is hidden. A section with nothing to show disappears from the page and from the menu.

- **Documents** (CVs, cover letter, video CV): put the files in `public/docs/` (names in `public/docs/LISEZMOI.txt`). The video card has a poster (`cv-video-poster.jpg`) and is the target of the "Watch my video CV" button in About, which only appears when `cv-video.mp4` is present. Publish CVs without your home address or date of birth.
- **Certifications** (`id="certifications"`, after Experience): each entry of `certifications` has a title, issuer, date, optional credential ID and an optional `file` in `public/certificates/`. The "View certificate" button only appears if the file exists; a date that is still a placeholder is hidden on the built site (the card stays).
- **Interests** (`id="beyond"`, tabs Agriculture / Travel / Football / Gaming & setup / Music / Photography): each entry of `interests` has a label, an intro sentence, `photos` (`{ src, alt, caption }`, add `portrait: true` for a vertical photo) and optional `videos`. On the built site a category is hidden if its intro is a placeholder, if it has no photo or video, or if a file is missing. The Agriculture tab ends with the "From the fields to AI" block (`beyondBridge`, keep it consistent with the About text).
- **Activities** (`id="activities"`, after Projects): each entry of `activities` has a title, date, role, description, tags, 1 or 2 photos (in `public/photos/` or `public/activities/<name>/`) and optional `links` (certificate, source code). On the built site a role that is still a placeholder is hidden, and so is a link whose URL is a placeholder or whose file is missing. Never copy source code into `public/`: link to the GitHub repository instead.
- **Creative work** (`id="creative"`, after Activities): each entry of `creativeWorks` has a title, description, tools, an optional note, role, date and a gallery of images and/or `videos` (with a poster) in `public/creative/<name>/` (click on an image opens the lightbox). Role and date are hidden on the built site while they are placeholders.
- Photos: 3:2, faces visible, in `public/photos/`, then run `python scripts/optimize-photos.py` (names in `public/photos/LISEZMOI.txt`).
- Videos: in `public/videos/` with a poster image (`*-poster.jpg`); they only download when the visitor presses play.
- Files checked by the site are listed at build time from `public/docs`, `photos`, `videos`, `certificates`, `activities`, `creative` and `projects` (see `vite.config.js`). Restart `npm run dev` after adding a file.
- Every text is written in English and French: `{ en: "...", fr: "..." }` (see `src/i18n/lang.ts`).

## The 3D avatar

The avatar is a turntable video (one full turn) turned into 100 transparent images packed in sprite sheets (`public/avatar/`). The page draws the image that matches the current angle on a canvas.

To use a new video (one exact turn that loops, still camera):

```bash
pip install rembg pillow numpy   # ffmpeg must be installed too
python scripts/build-avatar-360.py scripts/source/avatar-loop.mp4 --front 15
```

`--front` is the frame number where the avatar faces the camera. The script prints the frame size to copy into `avatar360` in `src/constants/profile.ts`.

## Contact form (optional)

Copy `.env.example` to `.env` and fill in your [EmailJS](https://www.emailjs.com/) keys. On Vercel or Netlify, add the same variables in the project settings. Without them, the form opens the visitor's mail app.

## AI assistant

The chat button (bottom right) answers questions about my studies, internships, projects, skills, activities and interests.

- **The page** (`src/components/chat/`) loads the widget only after the page has finished loading, and sends the questions to `/api/chat`.
- **The serverless function** (`api/chat.ts`) calls the model through [OpenRouter](https://openrouter.ai/) with the key stored on the server. It accepts POST only, from the site's own domain and localhost; allows 20 messages per 10 minutes per visitor; refuses messages over 500 characters; sends only the last 8 messages; and caps answers at 400 tokens.
- **What it knows** is built from `src/constants/` by `scripts/build-chat-knowledge.mjs` into `api/_knowledge.ts`, on every `npm run dev` and `npm run build`. Edit the site and the assistant follows. Commit `api/_knowledge.ts` with your content changes. Only what the published site shows goes in (no e-mail address, phone number, address or date of birth).

### The API key: never in the code

The key is read from the **server** environment variable `LLM_API_KEY`. It must **never** start with `VITE_` (Vite copies `VITE_` variables into the public page) and must never be written in a file under `src/`, `api/` or in `.env.example`.

**Locally**, create `.env.local` at the root of the project (it is ignored by git):

```bash
LLM_API_KEY=your-openrouter-key
LLM_MODEL=                     # optional, default: google/gemini-2.5-flash-lite
```

Then either:

- `npm run dev` (or `npm run build && npm run preview`): Vite serves `api/chat.ts` at `/api/chat` itself, nothing else to install; or
- `npx vercel dev`: runs the site and the function exactly as Vercel does (needs a free Vercel account; the first run links the folder to a Vercel project). If it does not pick up the key from `.env.local`, add the key in the Vercel settings (below) and run `npx vercel env pull .env.local`.

**On Vercel**: Project → Settings → Environment Variables → add `LLM_API_KEY` (and optionally `LLM_MODEL`) for Production and Preview, then redeploy. Vercel detects `api/chat.ts` on its own. A custom domain works out of the box; to allow another domain as well, add `ALLOWED_ORIGINS=https://example.com` (comma-separated).

> GitHub Pages cannot run the function (static hosting only): the assistant needs Vercel (or another host with serverless functions).

To change the model, set `LLM_MODEL` to any [OpenRouter model id](https://openrouter.ai/models). Cheap and fast ones work best.

## Credits

- Built on the open-source template [reactjs18-3d-portfolio](https://github.com/ladunjexa/reactjs18-3d-portfolio) by Liron Abutbul (MIT, see `LICENSE`).
- 3D models from Sketchfab, licensed CC-BY-4.0: [Stylized planet](https://sketchfab.com/3d-models/stylized-planet-789725db86f547fc9163b00f302c3e70) by cmzw, [Gaming Desktop PC](https://sketchfab.com/3d-models/gaming-desktop-pc-d1d8282c9916438091f11aeb28787b66) by Yolala1232.
