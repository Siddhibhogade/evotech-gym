
# Gold's Gym Ravet — Member Engagement Platform

A responsive Next.js frontend combining member engagement workflows and personal training management for Gold's Gym Ravet.

## Requirements
- Node.js 20.9 or newer
- npm
- VS Code (recommended)

## Run locally

Open the folder containing `package.json` in VS Code. In the terminal, run:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Included features

### Member Engagement
- Member registration and records
- BCA appointment booking and confirmation
- Health history questionnaire
- Informed consent with typed signature and date
- Member goals and concerns
- Fitness testing and trainer assessment
- Fitness feedback
- BCA management

### Personal Training Platform
- Demo login with Owner, Branch Manager and Trainer roles
- PT session scheduling and management
- PT feedback
- Simulated WhatsApp reminder queue
- Campaign management
- Branch settings and CSV reports

## Health history and consent

The platform includes health history and informed consent workflows. Booking and session completion can be configured to require completed forms.

## Important technical notes

This is a frontend prototype. Some features use fictional sample data and browser localStorage. It does not yet provide production authentication, secure shared database storage, live WhatsApp integration, payment processing or secure medical-data management.

Before using real member information, integrate a secure backend, implement role-based access and obtain approval from authorized Gold's Gym management for the consent wording and health-data handling.

## Deployment

Push the integrated project to GitHub and import the repository into Vercel.
