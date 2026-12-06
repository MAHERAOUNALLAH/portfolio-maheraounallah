# Maher Aounallah — Portfolio

Personal portfolio of **Maher Aounallah**, Computer Science student at ISITCOM (University of Sousse) — AI, computer vision, React and Three.js.

![Screenshot of the portfolio](.github/screenshot.jpg)

## Features

- **3D avatar** in the hero: drag it to turn it all the way around; it turns towards the mouse cursor when idle.
- Interactive 3D tech-stack balls, rotating Earth and star field (React Three Fiber).
- Experience timeline, projects linked to their GitHub repositories, downloadable documents.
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

- `src/constants/profile.ts`: identity, internship, documents, "Beyond the code" cards
- `src/constants/index.ts`: navigation, skills, experience timeline, projects

**Drafts.** With `npm run dev` everything is shown, including placeholders marked `[À COMPLÉTER : …]`, so you can see what is left to fill in. On the built site (`npm run build`), a card that still has a placeholder or whose file is missing is hidden. A section with nothing to show disappears from the page and from the menu.

- Documents (CVs, cover letter, video CV): put the files in `public/docs/` (names in `public/docs/LISEZMOI.txt`).
- Photos for "Beyond the code": put them in `public/photos/`, then run `python scripts/optimize-photos.py`.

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
