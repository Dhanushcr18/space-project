# Aetheris — Interactive Space Explorer

A futuristic, deep-space observatory web application built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**, transforming the Google Stitch **Aetheris Space Explorer** UI/UX design system into a complete, interactive frontend experience.

---

## Features & Pages

### 1. Landing Page (`/`)
- Deep cosmic background with animated starfield and concentric glowing orbital rings featuring the Sun and all eight planets.
- Hero glassmorphism panel with **EXPLORE THE UNIVERSE** display typography.
- Direct navigation to the **Solar System Explorer** (`Explore Universe` / `Launch Explorer`) and **Planet Comparison** (`Planet Comparison`).
- Bottom observatory telemetry strip (`1 Sun (G2V)`, `8 Planets`, `290+ Moons`, `4.57B Years`).

### 2. Solar System Explorer (`/explorer`)
- Interactive orrery displaying the **Sun** and all **eight planets** (Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune).
- **Gentle Orbital Motion**: Continuous, slow orbital animation with a Play/Pause toggle (automatically respects `prefers-reduced-motion`).
- **Pan & Zoom Controls**: Drag to pan, scroll wheel or HUD buttons to zoom (`65%`–`180%`), and `Reset View` to recenter.
- **Planet Information Drawer**: Clicking any planet (or selecting it from the bottom Planet Navigation Dock) highlights its orbit and opens a glassmorphic slide-over drawer with telemetry, an interesting fact, and a link to its full dossier.

### 3. Planet Details (`/planet/:planetId`)
- Dynamic dossier supporting all eight planets (`/planet/mercury` through `/planet/neptune`).
- Planet switcher bar plus **Previous** / **Next** planet navigation.
- Displays planetary visual, classification badge, orbital order (`ORBIT #01`–`ORBIT #08`), description, telemetry cards (Distance from Sun, Diameter, Temperature with surface/cloud-top context, Orbital Period, Number of Moons), and Interesting Facts.
- Contextual `Back to Solar System` and `Compare Planet` actions.

### 4. Planet Comparison (`/compare`)
- Side-by-side comparison for any two planets with automatic updates on selection.
- Includes **Compare Planets**, **Swap**, and **Reset Comparison** controls, plus a prompt if the same planet is selected on both sides.
- Visual comparison bar charts with ratio badges for:
  - Equatorial Diameter (`km`)
  - Distance from Sun (`M km` / `B km`)
  - Mean Temperature (`°C` with surface / 1-bar cloud-top labels)
  - Orbital Period (`days`)

### 5. Space Facts (`/facts`)
- Curated fact cards covering **all eight planets**.
- Working category filters: **All**, **Terrestrial**, **Gas Giants**, and **Ice Giants**.
- Keyboard-accessible cards that open a detailed **Fact Modal** with a direct link to the corresponding Planet Details page.

---

## Design System

- **Colors**:
  - Background: `#080D1E`
  - Surface: `#0E1324` / Container `#1A1F30`
  - Primary Cyan: `#8ED5FF` / `#38BDF8`
  - Secondary Purple: `#D0BCFF`
  - Solar Amber: `#FFC176`
  - Text: `#DDE1FA`
- **Typography**:
  - Headings & Display: `Red Hat Text`
  - Body & UI Labels: `Instrument Sans`
  - Astronomical Telemetry (`tabular-nums`): `Source Code Pro`
- **Accessibility & Motion**:
  - Respects `prefers-reduced-motion` across CSS keyframe orbits and Framer Motion transitions.
  - Responsive navigation with a mobile menu drawer and touch-friendly controls.

---

## Tech Stack

- **React 19** & **React Router DOM 7**
- **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/postcss`)
- **Framer Motion**
- **Lucide React** & **Material Symbols Outlined**

---

## Project Structure

```text
├── index.html
├── package.json
├── postcss.config.js
├── vite.config.js
├── stitch_cosmic_orbit_solar_system_explorer/   # Original Google Stitch HTML & design system docs
└── src/
    ├── App.jsx                                  # Client-side routing
    ├── main.jsx                                 # Application entry point
    ├── index.css                                # Tailwind v4 @theme tokens & orbital keyframes
    ├── assets/planets/                          # Local planetary imagery (Sun + 8 planets)
    ├── data/
    │   ├── planets.js                           # Centralized astronomical data & metrics
    │   └── spaceFacts.js                        # Categorized space facts for all 8 planets
    ├── components/
    │   ├── ComparisonChart.jsx
    │   ├── FactModal.jsx
    │   ├── Navbar.jsx
    │   ├── PlanetDrawer.jsx
    │   ├── PlanetImage.jsx
    │   └── SpaceBackground.jsx
    └── pages/
        ├── LandingPage.jsx
        ├── SolarSystemExplorer.jsx
        ├── PlanetDetails.jsx
        ├── PlanetComparison.jsx
        └── SpaceFacts.jsx
```

---

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation & Development
```bash
npm install
npm run dev
```

### Production Build
```bash
npm run build
npm run preview
```
