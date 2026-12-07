# Real Mascot Costume Photographs

Place your real mascot costume images in this folder (`public/images/mascots/`).
Vite serves every file in `public/` from the site root (`/images/mascots/...`) and automatically includes it in production builds.

## Supported Formats

- **Transparent PNG (`.png`)** — Best for full-body mascot cutouts. Automatically stands on the 3D spotlight stage pedestal with dancing sway (`imageFit: 'contain'`).
- **WebP (`.webp`)** — Lightweight modern format for fast Android mobile loading. Set `imageFit: 'contain'` for transparent cutouts or `'cover'` for full-bleed photos. You can also provide both `webpUrl` and `imageUrl` (JPG/PNG fallback) for `<picture>` delivery.
- **JPG / JPEG (`.jpg`)** — Standard event or studio photographs. Automatically uses `object-cover` with face-centered framing (`imagePosition: '50% 20%'`).

## Recommended Filenames

- `friendly-lion.png` (or `.webp` / `.jpg`)
- `playful-panda.png` (or `.webp` / `.jpg`)
- `cheerful-teddy.png` (or `.webp` / `.jpg`)
- `cartoon-hero.png` (or `.webp` / `.jpg`)
- `festive-elephant.png` (or `.webp` / `.jpg`)
- `party-bunny.png` (or `.webp` / `.jpg`)

## How to Enable a Real Photograph

Open `src/data/siteContent.ts`, find the mascot in `MASCOT_GALLERY_SLOTS`, and set `imageUrl` (and optionally `webpUrl`):

```ts
imageUrl: '/images/mascots/friendly-lion.png',
// Optional WebP version for faster loading:
webpUrl: '/images/mascots/friendly-lion.webp',
```

If an image file is missing or fails to load, the gallery automatically falls back to the animated temporary mascot illustration with zero broken images.
