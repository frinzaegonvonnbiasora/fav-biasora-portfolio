# Frinz Aegon Vonn Biasora — Engineering Portfolio

Personal Computer Engineering portfolio web application showcasing software projects, web/mobile applications, and embedded hardware integration work.

**Live Site:** [https://portfolio-engr.web.app](https://portfolio-engr.web.app)

---

## Tech Stack

- **Frontend:** React, TypeScript, Vite
- **Hosting & Config:** Firebase Hosting (`.firebaserc`, `firebase.json`)
- **Tooling:** TypeScript (`tsconfig.json`), Vite (`vite.config.ts`)

---

## Highlights

- Responsive single-page engineering portfolio presenting full-stack/mobile builds and hardware/IoT prototypes.
- Fast production bundle built with Vite and served over Firebase Hosting.
- Environment-ready setup using `.env.example` for configuration without committing secrets.

---

## Running Locally

1. Clone the repository:
   `git clone [https://github.com/frinzaegonvonnbiasora/fav-biasora-portfolio.git](https://github.com/frinzaegonvonnbiasora/fav-biasora-portfolio.git)`
   `cd fav-biasora-portfolio`

2. Install dependencies:
   `npm install`

3. Copy `.env.example` to `.env` if environment variables are needed, then start the dev server:
   `npm run dev`

4. Build for production:
   `npm run build`

---

## Project Structure

- `src/` — Application components, pages, styles, and data/configuration
- `public/` — Static assets
- `firebase.json` & `.firebaserc` — Firebase Hosting configuration
- `.env.example` — Template for required environment variables
