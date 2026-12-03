# The Olive Table — Restaurant Website

A responsive restaurant website built with React and Vite. Includes a restaurant landing page, sample menu highlights, experience/story sections, location/contact details and a reservation request form that prepares a WhatsApp message.

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Deploy on Vercel
Import this GitHub repository in Vercel. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.

## Before launch
The current editable demo identity is **The Olive Table**. Replace it with the restaurant's approved name, logo, address, phone number, WhatsApp business number, opening hours, actual menu, prices and approved photography. The reservation form collects a preferred date/time and guest details, then opens a WhatsApp message for the restaurant to confirm manually; it does not check live table inventory or guarantee a booking. Update the WhatsApp destination in `src/App.jsx` from the generic `https://wa.me/?text=` URL to the restaurant's WhatsApp number once known.