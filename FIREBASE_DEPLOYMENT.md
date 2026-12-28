# TECHNICO Corporate Website — Firebase Deployment Guide

This project is pre-configured for **Google Firebase Hosting**, **Firebase Authentication**, **Cloud Firestore**, and **Firebase Storage**.

> **Do NOT deploy publicly until the website has been reviewed and approved.**

## 1. Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`.

## 2. Configure Firebase Environment Variables

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com/).
2. Enable **Authentication → Email/Password**, **Cloud Firestore**, and **Firebase Storage**.
3. Copy `.env.example` to `.env.local` and populate your Firebase Web App credentials:

```env
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

4. Never commit `.env.local` or private service account keys.

## 3. Authorize an Administrator Account

1. Create an admin user in **Firebase Console → Authentication → Users**.
2. Copy the user's `UID`.
3. In **Cloud Firestore**, create a document at `admins/{UID}` (e.g., `{ role: "admin" }`).
   - `firestore.rules` and `storage.rules` enforce that only users present in `admins/{UID}` (or carrying custom claim `admin == true`) can edit products, categories, catalogues, homepage content, upload files, or read/manage customer enquiries.

## 4. Production Build & Deploy Commands

When approved for launch:

```bash
npm install -g firebase-tools
firebase login
firebase use --add   # select your Firebase project
npm run build
firebase deploy --only firestore:rules,firestore:indexes,storage,hosting
```

## 5. Image Inventory & Authenticity

All TECHNICO product images live in `public/assets/products/` and are mapped back to their exact source PDF page in `src/data/image-inventory.json`.
The original 28-page TECHNICO catalogue PDF is served from `public/assets/catalogues/TECHNICO-FURNITURE-CATALOGUE-FULL-RANGE.pdf`.
