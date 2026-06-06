# Mortgage Calculator

A SEO-friendly React mortgage calculator using the **French amortization system** (constant monthly installments with decreasing interest and increasing principal).

Built with React, TypeScript, Sass, deployed to Firebase Hosting, with Google Analytics 4.

## Features

- Monthly installment calculation (French / constant-annuity amortization)
- Total interest paid over the loan term
- Full amortization schedule
- SEO: meta tags, Open Graph, JSON-LD structured data, `robots.txt`, `sitemap.xml`
- Google Analytics 4 event tracking

## Getting Started

```bash
npm install
cp .env.example .env
# Edit .env with your GA Measurement ID and site URL
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Environment Variables

| Variable | Description |
|---|---|
| `VITE_GA_MEASUREMENT_ID` | Google Analytics 4 Measurement ID (`G-XXXXXXXXXX`) |
| `VITE_SITE_URL` | Public URL (e.g. `https://your-project.web.app`) |

## Deploy to Firebase

1. Install the Firebase CLI: `npm install -g firebase-tools`
2. Log in: `firebase login`
3. Create a project at [Firebase Console](https://console.firebase.google.com/)
4. Update `.firebaserc` with your project ID
5. Replace `YOUR_FIREBASE_PROJECT` in `index.html`, `public/robots.txt`, `public/sitemap.xml`, and `.env`
6. Set up Google Analytics in Firebase (Project Settings → Integrations → Google Analytics)
7. Copy the GA4 Measurement ID into `.env`
8. Deploy:

```bash
npm run deploy
```

## French Amortization Formula

```
M = P × [r(1+r)^n] / [(1+r)^n − 1]
```

Where:
- **M** = monthly payment (fixed)
- **P** = loan principal
- **r** = monthly interest rate (annual rate ÷ 12)
- **n** = total number of months

Each month, interest is calculated on the remaining balance; the rest of the payment goes toward principal.

## License

This project is licensed under the [GNU General Public License v3.0 or later](LICENSE).
