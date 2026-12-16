# React Bits Analysis & Integration Plan

## Selected Components (Light-Theme Adapted)
1. **SplitText** (`src/components/reactbits/SplitText.jsx`): GSAP-powered character/word reveal for Hero headline and section titles.
2. **BlurText** (`src/components/reactbits/BlurText.jsx`): Smooth blur-to-sharp entrance for hero subtitle and key statements.
3. **Aurora** (`src/components/reactbits/Aurora.jsx`): Light-theme adapted soft pastel indigo/violet/sky-blue radial mesh background in Hero.
4. **SpotlightCard** (`src/components/reactbits/SpotlightCard.jsx`): Interactive cursor-tracking radial spotlight on crisp white/ivory cards (`#ffffff` / `#f8fafc` with `#4f46e5` subtle glow).
5. **Magnet** (`src/components/reactbits/Magnet.jsx`): Subtle magnetic pull on primary CTAs ("View Projects", "Contact Me", GitHub/Live Demo buttons).
6. **ScrollReveal / FadeContent** (`src/components/reactbits/FadeContent.jsx`): IntersectionObserver-based smooth entrance with `prefers-reduced-motion` support.

## Light Theme & Accessibility Rules
- All effects respect `@media (prefers-reduced-motion: reduce)`.
- Zero dark backgrounds; all surfaces remain `#fcfcfd`, `#ffffff`, or `#f4f5f8`.
- Minimal dependencies: `gsap` + native `IntersectionObserver` + CSS transitions.
