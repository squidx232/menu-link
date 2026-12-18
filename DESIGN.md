# MenuLink Design System (`DESIGN.md`)

## 1. Brand & Aesthetic
- **Tone**: Warm, tactile hospitality editorial—like a specialty coffee roaster's print menu paired with Swiss typographic restraint.
- **Palette**:
  - Primary dark canvas: `#120F0D` (Espresso) / `#1E1916` (Espresso Soft)
  - Primary light canvas: `#FBF8F3` (Warm Paper) / `#FFFFFF` (Surface) / `#F1EAE0` (Surface Alt)
  - Ink: `#120F0D`, Muted: `#6B635B`
  - Single accent: `#C8501A` (Copper) / `#D95D24` (Copper Bright)
- **Typography**:
  - Display: `Instrument Serif` (with `IBM Plex Sans Arabic` for RTL)
  - Body: `Plus Jakarta Sans`
  - Monospace metrics/labels: `JetBrains Mono`

## 2. Hard Rules (Anti-AI-Slop Constraints)
1. **No purple/blue gradients, no glassmorphic glow blobs, no neon/radar pulsing dots.**
2. **No generic 3-column icon-grid filler cards** (no numbered `01 / 02 / 03` vector boxes).
3. **Flatten wrappers**: Avoid unnecessary nested card-inside-card containers.
4. **Make one artifact dominant**: The interactive live phone menu (`#demoFrame`) is the centerpiece of the hero.
5. **Restrained motion**: Use crisp `cubic-bezier(0.22, 1, 0.36, 1)` transitions (`10–14px` settle, `opacity`), subtle image scale on hover, and smooth `requestAnimationFrame` 3D tilt—never bouncy springs or continuous floating loops.
6. **Real, art-directed photography**: Every photo in `#venues` must have cohesive warm lighting, high resolution, and editorial framing.
