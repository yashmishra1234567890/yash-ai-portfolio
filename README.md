# Yash Mishra — AI Engineer Portfolio

A responsive, dark portfolio starter built with Next.js, TypeScript, CSS, Framer Motion, and Lucide icons.

## 1. Requirements
- Node.js 20.9 or newer
- npm

## 2. Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## 3. Project structure

```text
yash-ai-portfolio/
├── app/
│   ├── globals.css       # All styling and responsive layouts
│   ├── layout.tsx        # Metadata and root layout
│   └── page.tsx          # Portfolio sections and content
├── public/
│   ├── images/
│   │   ├── buildwithindia.jpg
│   │   └── tech-pragyan.jpg
│   └── resume.pdf        # Add your PDF resume here
├── package.json
├── next.config.ts
├── tsconfig.json
└── README.md
```

## 4. Personalize before publishing

Search in `app/page.tsx` and replace:
- `YOUR_EMAIL@example.com` with your real email address.
- `https://www.linkedin.com/` with your LinkedIn profile URL.
- Add the actual live demo URLs in each project's `demo` field.
- Add your ISL Translator GitHub URL if it is public.
- Confirm the wording and evidence for the Virtual Vista 2.0 win.
- Add your resume as `public/resume.pdf`.

Update `metadataBase` in `app/layout.tsx` after you have a real domain.

## 5. Deploy

Push the project to GitHub, import the repository into Vercel, and deploy. Add your custom domain later if desired.
