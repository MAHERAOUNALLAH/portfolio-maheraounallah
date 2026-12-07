# Maher Aounallah — Portfolio

Personal portfolio of **Maher Aounallah**, Computer Science student at ISITCOM (University of Sousse) — AI, computer vision, React and Three.js.

![Screenshot of the portfolio](.github/screenshot.jpg)

## Features

- **3D avatar** in the hero: drag it to turn it all the way around; it turns towards the mouse cursor when idle.
- Interactive 3D tech-stack balls, rotating Earth and star field (React Three Fiber).
- Experience timeline, certifications, projects linked to their GitHub repositories, activities (hackathons), 3D creative work, downloadable documents and a video CV.
- Contact form (EmailJS, or the visitor's mail app when EmailJS is not configured).
- Responsive, and respects the system "reduce motion" setting.

## Tech stack

React 18 · TypeScript · Vite · Tailwind CSS · Three.js / React Three Fiber / Drei · Framer Motion · EmailJS

## Run it locally

```bash
npm install
npm run dev      # http://localhost:5173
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

## Credits

- Built on the open-source template [reactjs18-3d-portfolio](https://github.com/ladunjexa/reactjs18-3d-portfolio) by Liron Abutbul (MIT, see `LICENSE`).
- 3D models from Sketchfab, licensed CC-BY-4.0: [Stylized planet](https://sketchfab.com/3d-models/stylized-planet-789725db86f547fc9163b00f302c3e70) by cmzw, [Gaming Desktop PC](https://sketchfab.com/3d-models/gaming-desktop-pc-d1d8282c9916438091f11aeb28787b66) by Yolala1232.
