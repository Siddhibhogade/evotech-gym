# Gold’s Gym Gym Engagement Platform — Frontend Demo

This is a **frontend-only demo** for the Gold’s Gym developer brief. It uses fictional data, Zustand and browser `localStorage`. It does not connect to a real database, ERP, WhatsApp API, payment gateway or live member health records.

## Requirements
- Node.js 20.9 or newer
- npm
- VS Code (recommended)

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Demo login
Open `/login`, choose Owner, Branch Manager or Trainer, then click **Enter demo**. No real password or authentication is used.

## Included pages
- `/login` — demo role selection
- `/admin` — dashboard
- `/admin/pt/new` — schedule PT
- `/admin/pt` — manage PT sessions and complete them
- `/b/golds-ravet/pt-feedback/demo` — PT feedback demo
- `/admin/automation` — simulated WhatsApp queue and demo clock
- `/admin/campaigns` — create mock campaigns
- `/admin/settings` — branch settings and CSV reports

## Health history & consent forms
Digitised from the Gold's Gym Ravet paper forms (Health History Questionnaire + Informed Consent):
- `/admin/pt/new` — shows the member's form status; booking is blocked until the forms are complete (form can be filled inline)
- `/admin/pt` — "Health & consent" column, view/update form, send reminder (queued in Automation); a session can only be completed once forms are complete
- `/admin` and `/admin/settings` — pending/complete form counts
- Data lives in `healthForms` in `src/store/gym-store.ts` (keyed by member ID); form logic in `src/lib/health-forms.ts`; UI in `src/components/health-form.tsx`
- The paper **Fitness Test** sheet is not included here: it belongs to the fitness-assessment screens.

## Important integration note
Siddhi owns the member booking, BCA, fitness assessment, feedback and member-record screens. This starter project includes fictional sample members so your screens can be tested independently. When joining Siddhi's code, agree on one shared `Branch`, `Member`, `Booking`, `Feedback` and `PTSession` TypeScript model, then merge her member data into `src/store/gym-store.ts`. Do not create a second independent member list in the final integrated app.

## Deploy
Push this repository to GitHub, then import the GitHub repository into Vercel. See the step-by-step guide in `DEPLOYMENT.md`.
