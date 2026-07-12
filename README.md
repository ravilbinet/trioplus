# TRIOPLUSAUTOMATION — Corporate Website

Premium electrical engineering & industrial automation website.
**Powering Industry. Automating the Future.**

## Tech Stack
- Next.js 15 (App Router) · React 19 · TypeScript
- Tailwind CSS · Framer Motion · GSAP (ScrollTrigger)
- React Three Fiber (3D energy-grid hero)
- Lenis smooth scroll · Lucide icons
- React Hook Form + Zod · EmailJS

## Getting Started
```bash
npm install
cp .env.local.example .env.local   # add your EmailJS keys
npm run dev
```
Open http://localhost:3000

## Structure
```
app/                  # routes: / /about /services /projects /contact
  layout.tsx          # fonts, SEO metadata, JSON-LD, Navbar/Footer
  sitemap.ts robots.ts
components/
  layout/             # Navbar, Footer, PageHeader
  sections/           # Hero, Services, About, WhyChooseUs, Projects,
                      # Industries, Process, Certificates, Testimonials,
                      # FAQ, Contact
  three/HeroScene.tsx # R3F 3D scene (code-split, client-only)
  ui/                 # GlassCard, Reveal, SectionHeading, Counter, Magnetic
lib/                  # data.ts (all content), validation.ts, utils.ts
public/               # logo, image placeholders (projects/, about/, testimonials/)
```

## Replacing placeholders
- **Images:** drop real photos into `public/projects/*.jpg`, `public/about/team.jpg`,
  `public/testimonials/avatar-N.jpg`, `public/og-image.jpg`, then remove the
  "[ ... photo ]" placeholder overlays in `Projects.tsx` / `About.tsx` / `Testimonials.tsx`.
- **Google Maps:** replace the placeholder block in `components/sections/Contact.tsx`
  with an `<iframe>` embed of your location.
- **Contact details:** edit `CONTACT_INFO` in `lib/data.ts`.
- **Domain:** update `SITE_URL` in `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`.

## Performance notes
- 3D hero is dynamically imported (`ssr: false`) so it never blocks first paint.
- `next/image` everywhere, AVIF/WebP enabled, lazy loading by default.
- `prefers-reduced-motion` respected globally (CSS + Lenis disabled).
