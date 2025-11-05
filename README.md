# Affiliate AI Studio

Affiliate AI Studio is a Next.js web experience built for creators who monetise through affiliate marketing on Instagram Reels and YouTube Shorts. It ships with an AI-assisted campaign generator that produces hooks, scripts, captions, funnels, and monetisation tactics tailored to your niche and offer.

## ✨ Features

- **AI Campaign Generator:** Feed the app your niche, offer, tone, and goals to receive a complete short-form content blueprint.
- **Cross-Platform Playbooks:** Posting cadences, retargeting angles, and collaboration ideas optimised for Instagram and YouTube.
- **Conversion-Ready Assets:** Ready-to-paste captions, CTA prompts, thumbnail ideas, and monetisation tips.
- **Creator Resources:** Launch checklists and swipe files for promoting affiliate offers through short-form video.

## 🚀 Tech Stack

- [Next.js 14](https://nextjs.org/) with the App Router
- [React 18](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [TypeScript](https://www.typescriptlang.org/)

## 🛠️ Development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to interact with the experience.

### Linting & Build

```bash
npm run lint
npm run build
```

## 📁 Key Directories

- `app/` – App Router pages, API routes, and global styles.
- `components/` – Reusable UI components and sections.
- `lib/` – Business logic for the AI-inspired campaign generator.
- `public/` – Static assets (favicon, Open Graph image).

## 📦 Deployment

The project is optimised for Vercel. Deploy with:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-e1417a2f
```

## 📝 License

MIT © Affiliate AI Studio
