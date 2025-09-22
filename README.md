# Patient Records Dashboard (Jarurat Care)

A simple React (Vite) app demonstrating routing, state management with hooks, and API integration via mock JSON.

## Features
- Header with navigation (Home, Patients, About)
- Patients page: fetch from `public/patients.json`, responsive grid cards, search by name
- Modal to view patient details
- Add New Patient (local state only)
- Loading and error states

## Tech
- React + Vite
- React Router DOM
- Vanilla CSS (responsive)

## Local Setup
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Deployment (Vercel)
This repo includes `vercel.json` for SPA routing.

### One-time setup
1. Install Vercel CLI (optional):
```bash
npm i -g vercel
```
2. Login:
```bash
vercel login
```

### Deploy
From the project root:
```bash
vercel --prod
```
The build command is `vite build` and output is `dist`.

If deploying from GitHub, import the repo at `vercel.com/new`, framework: Vite, build: `npm run build`, output: `dist`.

## Screenshots
- Add screenshots of Home and Patients pages here.

## Notes
- Mock API lives at `public/patients.json`. Replace with a real API if needed.
