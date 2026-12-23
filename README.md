# FIGURA — Collectible 3D Figures

An online store demo for collectible figures. Every figure is a real 3D model that you can rotate right in the browser.

![FIGURA catalog with rotating 3D figures](docs/preview.jpg)

## Features

- **3D gallery.** Figures are rendered with React Three Fiber in responsive rows (4, 3 or 2 columns depending on screen width).
- **Lazy rendering.** A row's WebGL canvas mounts only when the row is near the viewport, which saves GPU and memory.
- **Interactive models.** Drag a model to rotate it around the Y axis, or click it to open its product page.
- **Product page.** Large 3D view, description, price, "Add to favorites" and "Add to cart".
- **Favorites and cart.** Shared state through React Context, saved in `localStorage` between visits.
- **Cart drawer.** Change quantities, remove items, see the total. Closes on Escape, on outside click or on route change.
- **Animations.** GSAP intro and scroll animations. They are turned off when the user prefers reduced motion.
- **Accessibility.** Keyboard focus styles, ARIA labels, live regions for status messages, and screen-reader-only text.

## Tech stack

- React 19 and React Router
- Three.js, `@react-three/fiber`, `@react-three/drei`
- GSAP with `@gsap/react` and ScrollTrigger
- Vite, with Oxlint for linting

## Getting started

Requirements: [Node.js](https://nodejs.org/) 20 or newer.

```bash
npm install
npm run dev
```

Then open the local address that Vite prints, usually http://localhost:5173.

## Scripts

| Command           | Description                            |
| ----------------- | -------------------------------------- |
| `npm run dev`     | Start the development server           |
| `npm run build`   | Build the production bundle to `dist/` |
| `npm run preview` | Preview the production build locally   |
| `npm run lint`    | Run Oxlint                             |

## Project structure

```
src/
├── components/
│   ├── Context/       # Cart and favorites state (React Context + localStorage)
│   ├── FigurePage/    # Product page and favorites page
│   ├── FigureStage/   # 3D gallery: rows, scene, models, camera, lights, labels
│   ├── Header/        # Navigation and cart drawer
│   ├── Hero/          # Home page intro and gallery section
│   └── Loader/        # 3D model loading progress
├── config/scene.js    # Shared camera, sizing and animation settings
├── data/figures.js    # Product catalog
├── hooks/             # Layout and viewport hooks
├── utils/             # Model measuring and centering
├── App.jsx            # Routes
└── main.jsx           # Entry point and providers
public/
└── 3d model/          # GLB models, one folder per figure
```

## Adding a figure

1. Put the `.glb` file in `public/3d model/<figure-id>/source/`.
2. Add an entry to `src/data/figures.js` with `id`, `name`, `url`, `price`, `description`, `highlightColor` and an optional `scale`.

## Note

This is a portfolio project. The cart does not place orders or take payments.

The Furina model is a fan-made model of a character from Genshin Impact (© HoYoverse). It is used here for non-commercial demonstration only.
