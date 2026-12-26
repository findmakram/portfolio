# Makram Ibrahim Portfolio

My personal portfolio: an animated single-page site with 3D canvas elements, built with Next.js 16, React, TypeScript, Tailwind CSS, Framer Motion, and React Three Fiber.

**Live site:** https://portfolio-azure-eta-25.vercel.app

## Sections

- **Hero** with a particle background and 3D scene
- **About** and services cards
- **Experience** timeline (react-vertical-timeline-component)
- **Tech** stack rendered as 3D balls
- **Works** project cards with tilt effects
- **Contact** form through EmailJS, a 3D Earth, and an optional Calendly booking widget

## Requirements

Node.js 20.9+ (22 LTS recommended).

## Local development

```bash
npm ci
npm run dev
```

## Production checks

```bash
npm run lint
npm run build
npm run start
```

## Contact form configuration

Set these variables in the deployment environment to enable EmailJS:

```text
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_ACCESS_TOKEN=
```

These values are delivered to the browser because the form sends through EmailJS client-side. Configure EmailJS domain restrictions and rate limits before launch. Without the values, the portfolio remains available and the form displays a direct email fallback.

## Project structure

```text
app/page.tsx              Page composition
app/components/sections/  Hero, About, Experience, Tech, Works, Contact
app/components/canvas/    Three.js scenes (Stars, Earth, Ball, particles)
app/components/layout/    Navbar, Loader, BackToTop, Calendly embed
app/constants/            Content: nav links, services, experience, projects, tech
app/hoc/                  Section wrapper with motion
```

Edit `app/constants/index.ts` to change experience, projects and tech.

## Before launch

- Confirm the work dates, role descriptions, project metrics, repository URLs, and contact details against the latest resume and live accounts.
- Confirm the EmailJS template field names match the payload in `app/components/sections/Contact.tsx`.
- Confirm the Calendly URL in `app/components/layout/CalendlyEmbed.tsx` is active and the booking widget is desired on the live site.
- Set the production canonical URL and social sharing metadata once the hosting domain is finalized.
