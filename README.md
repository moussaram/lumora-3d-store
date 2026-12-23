# LUMORA — Interactive 3D Lighting Store

A premium, responsive lighting storefront concept built with React, Three.js and React Three Fiber. Created as a portfolio showcase and a reusable client project starter.

## Features
- Interactive 3D lamp with orbit controls and animated lighting
- Four live light-color presets
- Product collection, product cards and working front-end cart
- Responsive layouts for desktop, tablet and mobile
- Reduced-motion support
- No authentication screens

## Stack
React · Vite · Three.js · React Three Fiber · Drei · GSAP-ready architecture · Lucide

## Run locally
```bash
npm install
npm run dev
```

Create a production build:
```bash
npm run build
npm run preview
```

## Before selling or launching for a client
This repository is a front-end commerce demo, not a complete WooCommerce installation. The checkout is intentionally a contact request. For a real store, connect a WordPress + WooCommerce backend (products, inventory, tax, shipping, orders and payment gateway), replace demo product data and contact details, and configure legal pages, analytics and domain/hosting. Do not collect card data in this front end.

## Customization
- Product catalog and prices: `src/App.jsx`
- 3D lamp geometry and lighting: `src/Lamp.jsx`
- Visual system and responsive rules: `src/styles.css`

## License
Add an appropriate license before public redistribution or commercial handoff.