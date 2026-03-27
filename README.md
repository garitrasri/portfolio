# Aritra Ghosh — Portfolio

A clean, editorial-style portfolio built with **Next.js 15**, **Tailwind CSS v4**, and **Framer Motion**.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| Next.js 15 (App Router) | Framework — routing, SSR, font optimisation |
| Tailwind CSS v4 | Utility-first styling |
| Framer Motion v12 | Scroll-triggered animations, page transitions |
| TypeScript | Type safety |
| DM Sans + Playfair Display | Typography (Google Fonts via next/font) |

---

## Local Setup — Step by Step

### Prerequisites

Make sure you have these installed:

- **Node.js** v18.18 or higher → [nodejs.org](https://nodejs.org)
- **npm** v9+ (comes with Node.js) or **pnpm** / **yarn** if preferred

To check your version:
```bash
node -v
npm -v
```

---

### 1. Clone or download the project

If you received this as a zip, extract it. Otherwise clone from your repo:
```bash
git clone <your-repo-url>
cd portfolio
```

If starting fresh:
```bash
mkdir portfolio && cd portfolio
# paste all the files in here
```

---

### 2. Install dependencies

```bash
npm install
```

This installs: Next.js, React 19, Framer Motion, Tailwind CSS v4, TypeScript, and all dev tools.

---

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The dev server uses **Turbopack** for near-instant hot reload.

---

### 4. Customise your content

All your personal data lives in one file:

```
lib/data.ts
```

Edit it to update:
- `personal` — name, email, LinkedIn URL, bio
- `skills` — skill names and levels (0–100)
- `experience` — job roles, companies, highlights
- `projects` — project names, descriptions, tags

---

### 5. Build for production

```bash
npm run build
npm run start
```

---

### 6. Deploy (optional)

**Vercel** (recommended — zero config for Next.js):
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → Import project
3. It auto-detects Next.js and deploys. Done.

**Netlify** also works — select "Next.js" as framework preset.

---

## Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx        # Root layout — fonts, metadata
│   ├── page.tsx          # Composes all sections
│   └── globals.css       # Tailwind import + CSS variables
├── components/
│   ├── Navbar.tsx        # Sticky nav with active section indicator
│   ├── Hero.tsx          # Animated landing hero
│   ├── Skills.tsx        # Scroll-triggered skill bars
│   ├── Experience.tsx    # Vertical timeline
│   ├── Projects.tsx      # Project cards with hover animation
│   └── Contact.tsx       # Contact form + footer
├── lib/
│   └── data.ts           # All content — edit this file
├── package.json
├── tsconfig.json
├── next.config.ts
└── postcss.config.mjs
```

---

## Connecting the Contact Form

The contact form currently simulates sending. To make it functional, replace the mock `await` in `components/Contact.tsx` with a real service:

**Option A — Formspree (free, easiest):**
1. Sign up at [formspree.io](https://formspree.io)
2. Create a form → copy the endpoint
3. Replace the mock with:
```ts
await fetch("https://formspree.io/f/YOUR_ID", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(form),
});
```

**Option B — Resend (email API, for custom backend):**
Use a Next.js Route Handler at `app/api/contact/route.ts` with the Resend SDK.

---

## Customisation Tips

- **Colors**: edit the CSS variables in `app/globals.css` under `:root`
- **Fonts**: swap `DM_Sans` / `Playfair_Display` in `app/layout.tsx` with any Google Font
- **Animation timing**: tweak `transition` props in each component
- **Add your photo**: place it in `public/` and add an `<Image>` tag in `Hero.tsx`
