# Krishna Agarwal — Portfolio

React 18 + Vite + Tailwind CSS 3 + Framer Motion. The portfolio is a static front end and does not require an analytics or database service.

## Run
```bash
npm install
npm run dev
```

## Setup
1. **Headshot**: replace `public/profile.jpeg` with your photo (initials fallback is shown if the image is missing).
2. **Contact form**: set `VITE_CONTACT_ENDPOINT` (Formspree / Web3Forms). Without it, the form opens your mail app.
3. **Deploy**: push to GitHub and import the project in your preferred static hosting provider. No database or analytics configuration is needed.

## Structure
`src/data/portfolioData.js` is the single source of truth. Edit content there only.
