# TECHNICO LABORATORY PRODUCTS — Corporate Website

Modern, responsive corporate website for **TECHNICO Laboratory Products**, showcasing modular laboratory furniture, fume hoods, laminar air flow cabinets, biological safety cabinets, FM-approved safety storage cabinets, and laboratory accessories.

All product imagery is extracted directly from the original supplied TECHNICO full-range catalogue PDF and mapped in `src/data/image-inventory.json`.

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite 6, Tailwind CSS 3, Framer Motion, Lucide Icons, React Router 7
- **Backend / Database:** Firebase Authentication, Cloud Firestore, Firebase Storage (with automatic local preview fallback when `.env.local` is not configured)
- **Hosting Ready:** Vercel (`vercel.json`), Firebase Hosting (`firebase.json`), and Netlify (`netlify.toml`)

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Environment Variables

Copy `.env.example` to `.env.local` and configure your Firebase project credentials:

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

Never commit `.env`, `.env.local`, or private service account keys.

## Deployment Options

1. **Vercel (Recommended for Frontend)**
   - Import `https://github.com/sudharshanps/TECHNICO` in Vercel.
   - Framework Preset: **Vite** | Build Command: `npm run build` | Output Directory: `dist`.
   - Add the `VITE_FIREBASE_*` environment variables in Project Settings → Environment Variables.
2. **Firebase Hosting (Full Stack with Auth / Firestore / Storage)**
   - See [FIREBASE_DEPLOYMENT.md](./FIREBASE_DEPLOYMENT.md) for `firestore.rules`, `storage.rules`, admin authorization (`admins/{uid}`), and `firebase deploy` steps.
3. **Netlify**
   - Configured via `netlify.toml` (`npm run build` → `dist`, SPA redirect rule included).

## Features

- Full blue & white corporate theme with the red `TECHNICO LABORATORY PRODUCTS` wordmark
- Responsive navigation with multi-column Products mega menu, live global search, and breadcrumbs
- 21 product categories with searchable/sortable catalogue and dedicated product detail pages
- Dual WhatsApp business contacts (Kumar P & Senthil Kumar P) with dynamic product-prefilled messages
- Validated quotation enquiry form stored in Firestore (or local preview storage)
- Protected `/admin` dashboard with Products CRUD (including spec/feature rows), Categories CRUD, Enquiries management + CSV export, **Activity / Audit Logs** + CSV export, and Homepage content editor
