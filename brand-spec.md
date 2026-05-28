# OfficeChairs Cape Town Brand Spec

Source: `C:\Users\Admin\dev\1.0Work\PROTOTYPE\stitch-design-showcase`

## Tokens

```css
:root {
  --bg: oklch(98.6% 0.013 294);
  --surface: oklch(98.6% 0.013 294);
  --surface-low: oklch(96.3% 0.020 286);
  --surface-mid: oklch(93.5% 0.030 280);
  --surface-high: oklch(90.8% 0.040 270);
  --fg: oklch(21.2% 0.042 263);
  --muted: oklch(40.2% 0.022 263);
  --border: oklch(80.7% 0.013 265);
  --accent: oklch(16.8% 0.043 258);
}
```

## Type

- Display: `"Hanken Grotesk", system-ui, sans-serif`
- Body: `"Inter", system-ui, sans-serif`
- Mono: `ui-monospace, "JetBrains Mono", monospace`

## Layout Posture

- Modern minimalism with an architectural edge: consultant first, retailer second.
- Pale lavender-blue surfaces, deep blueprint navy anchors, and structural slate borders.
- 12-column desktop grid, 24px gutters, 64px desktop margins, 120px section gaps, and 20px mobile margins.
- Use 4px radii for cards, controls, tables, and advisory modules; pill shapes only for deliberate quote/action pairs.
- Prefer split panels, technical image wells, blueprint grid overlays, uppercase micro-labels, and border-led hierarchy over decorative shadows.
- Product modules should read like advisory showroom tools: best fit, specification, quote readiness, and support guidance before price pressure.

## B2B Mode Extension

The B2B toggle is an approved alternate mode for procurement users. It keeps the same Stitch-derived geometry and typography, but shifts the surface darker and rewrites the product language around teams, quantities, office fit-outs, and quote preparation.

```css
body.is-b2b {
  --bg: #07111f;
  --surface: #0b1626;
  --surface-lowest: #0f1b2d;
  --surface-low: #101f34;
  --surface-mid: #15283f;
  --surface-high: #1b324e;
  --surface-highest: #243d5d;
  --fg: #eef4ff;
  --muted: #b7c2d0;
  --outline: #8fa0b5;
  --border: #31435d;
  --accent: #d8e8ff;
  --accent-on: #07111f;
}
```

- Keep the B2B mode compact and quote-first, not lifestyle-led.
- The Chair Finder should start from quantity, workspace mix, range need, and quote facts.
- B2B CTAs should lead to quote preparation, not product browsing for its own sake.
