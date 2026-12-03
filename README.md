# The Olive Table — Restaurant Website

A responsive React + Vite restaurant landing page with a cinematic 3D hero scene built using Three.js, React Three Fiber and Drei.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Deploy on Vercel

1. Import this GitHub repository into Vercel.
2. Select **Vite** as the framework preset (Vercel usually detects it automatically).
3. Set the build command to `npm run build`.
4. Set the output directory to `dist`.
5. Deploy.

No environment variables are required for the demo site.

## Before publishing

Replace the demo restaurant name, address, phone number, email, menu and prices with the restaurant's real details. The reservation form currently prepares a WhatsApp message using the visitor's device; it does not check live table inventory or confirm a booking automatically. Configure the restaurant's WhatsApp number before launch.

The 3D hero is responsive and includes a reduced-motion fallback. On smaller devices it scales down to keep the page usable.
