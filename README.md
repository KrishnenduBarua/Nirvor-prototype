# Nirvor frontend

React application for Nirvor borrower, lender, and admin experiences.

## Stack

- React
- Vite
- Tailwind CSS

## Run locally

```bash
npm install
npm run dev
```

Open `/` for the public site and `/prototype` for the interactive, backend-free
presentation demo. The prototype uses illustrative sample data and keeps its
actions in the current page only. The live application is available at `/app`
and requires the Nirvor API.

## Deploy to Vercel

Import this repository in Vercel with the project root set to the repository
root. Vercel can use the existing Vite configuration with `npm run build` and
`dist` as the output directory. The included `vercel.json` rewrites routes such
as `/prototype` to the app entry point.
