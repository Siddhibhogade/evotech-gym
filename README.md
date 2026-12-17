# Gold's Gym Ravet — Member Engagement Frontend

A responsive Next.js frontend for a Gold's Gym Ravet member journey: member registration, BCA appointment booking, health history, informed consent, member concerns, fitness testing, feedback, BCA management and member records.

## Requirements
- Node.js 20 LTS or newer
- npm

## Run locally
Open this folder (the one containing `package.json`) in VS Code. In Terminal → New Terminal, run:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

If PowerShell cannot resolve npm but Node.js is installed in the default Windows location, use:

```powershell
$env:Path = "C:\Program Files\nodejs;" + $env:Path
& "C:\Program Files\nodejs\npm.cmd" install
& "C:\Program Files\nodejs\npm.cmd" run dev
```

## Main files
- `app/page.tsx` — all screens, navigation, form fields and client-side workflows.
- `app/globals.css` — responsive layout, styling, mobile navigation, print layout.
- `app/layout.tsx` — browser title and metadata.
- `public/golds-gym-logo.webp` — the Gold's Gym logo image supplied for this project.

## Included screens
1. Branch dashboard
2. Member registration and BCA booking
3. Health history questionnaire (18 Yes/No questions based on the supplied form)
4. Informed consent (programme information, acknowledgement, typed signature and date)
5. Booking confirmation
6. Member goals and concerns
7. Fitness test and trainer assessment (step-up, push-ups, squats, leg press, chest press, stand-and-reach, trainer notes)
8. Fitness feedback
9. BCA management
10. Member management

## Display accessibility
The header includes zoom controls from 80% to 130%, reset zoom, responsive layouts for mobile/tablet/desktop, and print styles for forms.

## Important production notes
This is a frontend prototype. Member records are stored in the current browser's localStorage and are not synchronized across users/devices. It does not yet include authentication, role-based access, a database, secure medical-data storage, appointment availability checks, payment processing, real WhatsApp reminders, file uploads to a server, or electronic-signature compliance. Connect a secure backend and have Gold's Gym's authorized management/legal team approve the consent text and health-data handling before using real member data. Do not use the sample frontend as a substitute for medical advice or physician clearance.
