# SHA Premium Website Concept

A premium multi-page React + Vite + TypeScript website concept for **Steven A Hunt & Associates (SHA)**.

## Stack

- React
- Vite
- TypeScript
- React Router
- Lucide React icons
- Custom CSS design system

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm install
npm run build
npm run preview
```

## Notes

- The design system follows the SHA colour hierarchy and spacing rules supplied in the brief.
- The site includes these pages:
  - Home
  - About
  - Services
  - Sectors
  - Projects
  - Case Study
  - Careers
  - Contact
- Contact form behaviour is **honest by design**. It prepares an email in the visitor's mail client rather than pretending to send data to a backend.
- Project profiles and contact details in `src/data/site.ts` are **prototype content** and should be replaced with live SHA information before production use.

## Files to customise first

- `src/data/site.ts`
- `src/styles.css`
- `src/pages/HomePage.tsx`
- `src/pages/ServicesPage.tsx`
- `src/pages/ContactPage.tsx`
