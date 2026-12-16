# Crimson Portfolio Transformation Report

## 1. Global Dark Crimson Palette
- **Backgrounds**: Near-black `#090609` and Dark Surface `#140A0E`.
- **Crimson Accents**: Primary `#DC143C`, Deep Blood Red `#8B0000`, Dark Crimson `#5A0010`, Accent `#FF1744`.
- **Typography**: `Space Grotesk` (display), `Instrument Serif` (editorial italic contrast), `Inter` (body), and `JetBrains Mono` (technical metadata/labels).

## 2. 10-Second Initial Loading Screen
- Implemented in `src/components/Preloader.jsx` with `GhostFibers` (`lightMode={false}`, `#DC143C` / `#FF1744` / `#8B0000`), `HARIHARAN` logo, and an animated 9.5s crimson progress bar, fading out at exactly `10,000ms` (or on click / `prefers-reduced-motion`).

## 3. Hero & Typography
- Left: `DESIGN-MINDED DEVELOPER` eyebrow, oversized `HARIHARAN` display typography, `Instrument Serif` role, and `Magnet` CTAs.
- Right: `hariharan-hero.jpg` (`object-fit: contain`) inside layered dark crimson glass panels with `TiltedCard` 3D depth, floating red glass cubes, and orbit ring.
- Background: `FluxLines` (`lightMode={false}`, `#DC143C`, `#8B0000`, `#FF1744`).

## 4. Verification
- `npm run build` passed cleanly with zero errors.
