# M. Umaid Rather — Portfolio

Personal portfolio of M. Umaid Rather, a frontend developer. It's a single-page site with an intro loader, selected work, expertise, an about section, testimonials and a contact footer.

Live: [umaidrather.vercel.app](https://umaidrather.vercel.app/)

## Features

- Typographic intro loader that hands off into the hero
- Hero with a canvas dot grid that reacts to the mouse (it only redraws while the dots are moving)
- Selected work: two featured projects, a "More projects" list with a sliding screenshot preview on hover, and a case-study dialog
- Scroll reveals and smooth scrolling with GSAP ScrollTrigger and Lenis
- Full-screen menu dialog that keeps keyboard focus inside it
- Accessibility: skip link, visible focus styles, and `prefers-reduced-motion` support throughout
- Copy-to-clipboard email button
- Vercel Analytics

## Tech stack

- [React 19](https://react.dev/) + [Vite 6](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/) (via `@tailwindcss/vite`)
- [GSAP](https://gsap.com/) + `@gsap/react` (ScrollTrigger)
- [Lenis](https://lenis.darkroom.engineering/) smooth scrolling
- [react-icons](https://react-icons.github.io/react-icons/)
- `@vercel/analytics`
- ESLint and Prettier (with `prettier-plugin-tailwindcss`)

## Project structure

```
src/
  App.jsx            Page layout, loader → hero handoff, Lenis setup
  sections/          Navbar, Hero, Works, Services (Expertise), About, Words (Testimonials), Banner, Contact
  components/        SiteLoader, ReactiveDots, AnimatedHeader, AnimatedTextLines, Marquee, EmailContact
  constants/         Projects, testimonials and social links
  hooks/             useReducedMotion
  index.css          Fonts, theme colours and section styles
public/
  assets/            Favicon and project screenshots
  fonts/amiamie/     Amiamie font family (woff2)
  images/            Portrait
  og-image.png       Social preview image (1200 × 630)
```

To add or edit projects, testimonials or social links, change `src/constants/index.js`.

## Running locally

```sh
npm install
npm run dev       # http://localhost:5173
```

Other scripts:

```sh
npm run build     # production build in dist/
npm run preview   # serve the production build
npm run lint      # ESLint
```

## Deployment

The site is deployed on Vercel. `vercel.json` rewrites every route to `index.html`.

## Credits

The original layout was inspired by and adapted from the work of [Ali Sanati](https://github.com/Ali-Sanati).
