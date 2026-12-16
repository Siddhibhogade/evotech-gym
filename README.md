# EvoTech Gym Engagement Frontend Demo

A frontend-only Next.js demo for Siddhi's eight screens in the EvoTech developer brief.

## Requirements
- Node.js 20 LTS (recommended)
- npm
- VS Code (recommended)

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Build check
```bash
npm run build
```

## Included demo screens
1. Branch landing / QR entry
2. BCA booking
3. Booking confirmation
4. Member concern form
5. Fitness assessment
6. BCA management
7. Fitness feedback
8. Member management

## Demo behavior
- Fictional data only.
- Data is stored in browser localStorage.
- WhatsApp messages, reminders, report attachments and QR destinations are simulated.
- No backend, real WhatsApp API, ERP, payment or health-record integration.
- The browser's localStorage is not suitable for real member or health data.

## GitHub deployment
Push this project to a GitHub repository. For a live interactive Next.js site, deploy the repository to Vercel (GitHub Pages does not run a Next.js server application in its normal configuration). See the step-by-step instructions provided with the project.


## Gold’s Gym logo customization
- Header logo: `app/page.tsx` (search for `goldsgym-logo-header`).
- Landing-page logo: `app/page.tsx` (search for `goldsgym-logo-hero`).
- Logo sizing and styling: `app/globals.css` (search for `.goldsgym-logo-header` and `.goldsgym-logo-hero`).
- The current image is loaded from the Gold’s Gym India promotions website. For a self-hosted image, place an authorized logo file at `public/golds-gym-logo.png` and change both image `src` values to `/golds-gym-logo.png`.
