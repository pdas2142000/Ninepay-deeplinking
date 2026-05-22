# Ninepay — Fintech Landing Page

A clean, modern Next.js landing page for the **Ninepay** fintech app, focused on driving App Store & Google Play downloads.

## Tech Stack

- **Next.js 14** (App Router)
- **CSS Modules** for scoped styling
- Google Fonts: Syne + DM Sans

## Getting Started

```bash
# Install dependencies
npm install

# Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Build for Production

```bash
npm run build
npm start
```

## Deployment

Deploy instantly to [Vercel](https://vercel.com):

```bash
npx vercel
```

## Customization

- **App Store link**: Update `href` in `app/page.js` → `appleBtn`
- **Google Play link**: Update `href` in `app/page.js` → `googleBtn`
- **Colors**: Edit CSS variables in `app/globals.css`
- **Phone balance/transactions**: Mock data inside the `<Home>` component
