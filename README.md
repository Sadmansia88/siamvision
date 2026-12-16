# Elias Varo — Cinematic Photography & Film Portfolio

React + Vite + Tailwind CSS v4, with GSAP ScrollTrigger, Lenis smooth scrolling, Framer Motion and Lucide icons.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # serve the build locally
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Home: cinematic video hero, featured photo grid, pinned horizontal film reel, vision, archive masonry, services |
| `/photography` | Nine photography disciplines, each with a large cover |
| `/photography/:category` | One discipline: cover, masonry gallery with lightbox, its projects |
| `/cinematography` and `/cinematography/:category` | Films grouped by category, hover-preview, fullscreen player |
| `/work/:slug` | Editorial case study for any photo or film project |
| `/about`, `/services`, `/contact` | About, services with rates, inquiry form |

## Editing content: everything is in `src/data/`

- **`site.js`**: your name, headline, email, socials, about-page text, equipment, achievements, collaborators.
- **`projects.js`**: one object per project. To add one, copy a block and change the fields. Pages, menus, related projects and "next project" links update by themselves.
  `title · type ('photo'|'film') · category · year · location · client · role · summary · overview · concept · story · responsibilities[] · production[] · credits[] · cover · gallery[] · video · duration · equipment · featured`
- **`categories.js`**: the 9 photography and 9 film categories (title, cover, description).
- **`services.js`**: services, starting prices, and the project-type and budget options on the contact form.

### Your own photos and films

1. Put photos in `public/media/img/`. For faster loading, also add an 800px-wide copy named `name-sm.jpg`.
2. Add the file's pixel size to `DIMS` in `src/data/media.js`, then use `img('name', 'caption')`.
   Or skip both steps and pass a full URL: `img('https://…/photo.jpg', 'caption')`.
3. Films: use `video('file')` for an mp4 in `public/media/video/`, or paste a YouTube or Vimeo URL straight into `video:`. The player embeds those automatically. Hover previews only work with mp4 files, so for YouTube or Vimeo films the card shows the poster.
4. The hero background is `public/media/video/hero.mp4`. Keep it short (10–15s), muted, about 1280px wide and under about 3 MB.

All bundled images and clips are generated placeholders, and the names, clients and credits are sample content.

## Contact form

Without configuration, the form checks what the visitor typed, then hands the message to their email app or lets them copy it. It never claims a message was sent. To get submissions by email, create a free form endpoint (Formspree, Web3Forms or Getform) and add it to `.env`:

```
VITE_FORM_ENDPOINT=https://formspree.io/f/xxxxxxx
```

## Deploying

- **Any static host (default):** uses hash URLs (`/#/about`) and needs no server setup.
- **Clean URLs:** build with `VITE_ROUTER=browser npm run build`. Your host also has to send unknown paths to `index.html`. Vercel: the included `vercel.json`. Netlify: the included `public/_redirects`.
- **Sub-folder hosting:** `VITE_BASE=./ npm run build`.

## Motion & accessibility

- Lenis drives smooth scrolling from GSAP's ticker, so ScrollTrigger stays in sync.
- Scroll reveals are declarative: add `data-reveal="up" | "img" | "words" | "stagger"` or `data-parallax="0.15"` inside any page that calls `useReveal(ref)` (`src/lib/motion.js`).
- With `prefers-reduced-motion`, smooth scrolling, the loader, parallax, reveals, and the pinned reel are turned off, the grain stops moving, and every element shows in its final state.
- The site has a skip link, focus outlines, a focus-managed lightbox and player (Esc to close, arrow keys and swipe to move between photos), aria labels and per-page titles and descriptions.
