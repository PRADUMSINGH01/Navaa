This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Deploy on Firebase Hosting

This project is configured for Firebase Hosting with Next.js Frameworks support (Cloud Functions 2nd Gen).

### Prerequisites
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Login: `firebase login`

### Deploy Command
```bash
firebase deploy
```
This will build your Next.js app and deploy it to Firebase Hosting + Cloud Functions.

### Important Notes
- **SSR & API Routes:** Supported via Cloud Functions.
- **Image Optimization:** Supported.
- **Environment Variables:** Make sure `NEXT_PUBLIC_` variables are set in your build environment. Secrets like private keys are handled automatically in Cloud Functions if using Google Cloud Identity.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
