# Blumi MVP Prototype

> **Talent is universal. Opportunity is not.**

AI-powered platform connecting talented students from underserved and developing countries with universities, scholarships, mentors, and educational opportunities worldwide.

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion**
- **shadcn/ui**
- **Lucide Icons**

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with hero, features, stats, testimonials |
| `/login` | Login page |
| `/signup` | Sign up page |
| `/dashboard` | Student dashboard with widgets |
| `/dashboard/universities` | University finder with filters |
| `/dashboard/scholarships` | Scholarship finder |
| `/dashboard/roadmap` | Personalized application timeline |
| `/dashboard/documents` | Document checklist & upload |
| `/dashboard/mentors` | Mentor marketplace |
| `/dashboard/community` | Student community feed |
| `/dashboard/ai-assistant` | AI counselor chat |
| `/dashboard/profile` | Editable student profile |
| `/dashboard/settings` | Theme, notifications, privacy |

## Demo Flow

1. Visit the landing page
2. Click **Get Started** or **Book a Demo** to explore
3. Sign up / Log in (no real auth — redirects to dashboard)
4. Explore all dashboard features with realistic mock data

## Design

- Dark mode by default with light mode toggle
- Premium aesthetic inspired by Stripe, Linear, Apple
- Glassmorphism, soft gradients, smooth animations
- Fully responsive (desktop & mobile)
