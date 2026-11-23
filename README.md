# Makram Ibrahim Portfolio

Portfolio built with Next.js 16, React, TypeScript, Tailwind CSS, Framer Motion, and React Three Fiber.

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

## Before launch

- Confirm the work dates, role descriptions, project metrics, repository URLs, and contact details against the latest resume and live accounts.
- Replace each `https://example.com` project demo URL in `app/constants/index.ts` with its real deployment URL before launch.
- Confirm the EmailJS template field names match the payload in `app/components/sections/Contact.tsx`.
- Confirm the Calendly URL in `app/components/layout/CalendlyEmbed.tsx` is active and the booking widget is desired on the live site.
- Set the production canonical URL and social sharing metadata once the hosting domain is finalized.
