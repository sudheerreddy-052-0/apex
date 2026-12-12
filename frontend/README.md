# Apex Motors 3D — Classic Metallic 3D Car Showroom

A modular frontend web application showcasing **52 popular Supercars, Hypercars, Formula Cars, and Off-Road vehicles** rendered purely as interactive **Three.js 3D models** (zero 2D car images).

## Project Structure
- `index.html` — Semantic HTML5 layout, top-left Light Bulb toggle, Cinematic 3D Stage, 52-Car Showroom, Auth/Add-Car/Studio/Admin modals, and Guide Doll SVG.
- `css/styles.css` — Classic Metallic design system (Light Mode: Brushed Titanium, Liquid Platinum & Champagne Gold; Dark Mode: Midnight Carbon Steel).
- `js/cars-data.js` — 52 real-world vehicles (13 Supercars, 13 Hypercars, 13 Formula Cars, 13 Off-Road Cars) with horsepower, model year, engine, top speed, and classic metallic paint presets.
- `js/engine-3d.js` — Real-life photography cinema viewer with gentle framing profiles (no 360° rotation, no headlight overlay) and automatic fallback handling.
- `js/auth.js` — Username & password-only authentication (`Sign Up`, `Log In`, `Sign Out`) with pre-seeded Admin account (`sudheerreddy` / `supra`).
- `js/guide-doll.js` — Interactive Guide Doll with real-time cursor-tracking eyes and first-time Sign-In onboarding steps.
- `js/app.js` — Main state controller for filtering, sorting, adding new 3D cars, live metallic resprays, cinematic camera profiles, and Admin moderation.

## Quick Start
Open `index.html` in any modern browser with internet access (to load Three.js r128 and Inter font from CDN), or run a local static server (`python3 -m http.server 8000`).
