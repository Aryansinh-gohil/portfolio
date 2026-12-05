# X-Inspired Developer Portfolio

A clean, responsive developer portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **React Router**, **Lucide React**, and **Framer Motion**, inspired by the design language and navigation of **X.com**.

## Quick Customization

1. Open `src/config/portfolio.ts` and update your personal details, education, experience, hackathons, and social profile URLs.
2. Add your PDF resume to `public/resume.pdf` (already linked via `resumeUrl: '/resume.pdf'`).
3. Enable live contact emails to `aryangohil2005@gmail.com` using **Web3Forms** (no backend required):
   - Visit [web3forms.com](https://web3forms.com) and enter `aryangohil2005@gmail.com` to get your free **Access Key**.
   - Paste the key into `web3formsAccessKey` in `src/config/portfolio.ts` (or set `VITE_WEB3FORMS_ACCESS_KEY` in `.env` / Vercel Environment Variables).

## Commands

```bash
npm install
npm run dev
npm run build
```

## Deployment

Includes `vercel.json` for SPA client-side routing on Vercel. Connect the repository to Vercel and deploy with the default Vite build settings (`npm run build`, output directory `dist`).
