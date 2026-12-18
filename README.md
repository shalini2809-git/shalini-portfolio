# Shalini B — Portfolio

Personal 3D portfolio website for **Shalini B** — Tech Entrepreneur, AI & Data Science Educator, Business Leader, and Technology Innovator.

- **Founder & CEO** — Tech Spark Academy (`https://www.techsparkacademy.in`)
- **Co-Founder & COO** — Zentavix Private Limited (`https://zentavixpvtltd.com`)
- **Location** — Arakkonam, Tamil Nadu, India

## Tech Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS (NEURALVERSE theme: `#030407`, `#080D17`, `#151D29`, `#00D9FF`, `#176BFF`, `#7955FF`, `#C8D5E0`, `#F2F5FA`)
- Three.js, React Three Fiber, Drei & custom GLSL shaders
- GSAP + ScrollTrigger, Framer Motion, Lenis smooth scrolling
- Lucide Icons

## Structure & Editable Content

- All centralized personal profile data (bio, roles, ventures, skills, projects, certifications): `src/data/profile.ts`
- **VOID ARCHIVE / 001** experimental contact & Connection Matrix portals: `src/components/void-archive/`
- Backend contact endpoint (supports `RESEND_API_KEY` for live email delivery, or local server archive fallback): `src/app/api/contact/route.ts`
- To activate recruiter PDF download, add the verified resume PDF at `public/documents/shalini-resume.pdf`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run start
```

### Optional Environment Variables

- `RESEND_API_KEY` — Enables direct email dispatch from `/api/contact` to `shalini280904@gmail.com`.
- `RESEND_FROM_EMAIL` — Custom verified sender address for Resend.
- `NEXT_PUBLIC_SITE_URL` — Deployed public origin for Open Graph `metadataBase`.
