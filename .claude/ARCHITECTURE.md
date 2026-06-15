# ARCHITECTURE.md — Stack & Struktur Sistem

## Tech Stack

### Core
| Layer | Teknologi | Versi |
|-------|-----------|-------|
| UI Framework | React | 18.3.1 |
| Language | TypeScript | (via Vite) |
| Bundler | Vite | 6.3.5 |
| Styling | Tailwind CSS v4 | 4.1.12 |
| CSS Engine | PostCSS + LightningCSS | — |

### UI Components
| Library | Peran |
|---------|-------|
| shadcn/ui (Radix UI) | Komponen utama: Button, Dialog, Card, dll |
| MUI v7 (Material UI) | Tersedia tapi belum banyak dipakai di V1 |
| lucide-react | Icon set |
| Framer Motion (`motion`) | Animasi komponen |

### Utilities
| Package | Kegunaan |
|---------|----------|
| `react-router` v7 | Routing (belum diimplementasi di V1) |
| `react-hook-form` | Form handling |
| `recharts` | Chart/grafik |
| `sonner` | Toast notifications |
| `clsx` + `tailwind-merge` | Class merging |
| `canvas-confetti` | Efek perayaan (tersedia) |
| `embla-carousel-react` | Carousel |
| `react-dnd` | Drag & Drop |
| `date-fns` | Date utilities |

### Package Manager
- **pnpm** (ada `pnpm-workspace.yaml`)
- Juga ada `bun.lock` — hindari mixing, gunakan `pnpm` sebagai standar

---

## Struktur Folder

```
/CSI Website
├── .claude/                  ← dokumentasi AI context (folder ini)
├── guidelines/
│   └── Guidelines.md         ← placeholder (belum diisi)
├── src/
│   ├── main.tsx              ← entry point React, mount ke #root
│   ├── app/
│   │   ├── App.tsx           ← SELURUH WEBSITE dalam 1 file (~1279 baris)
│   │   └── components/
│   │       ├── ui/           ← shadcn/ui components (40+ komponen)
│   │       └── figma/
│   │           └── ImageWithFallback.tsx   ← helper dari Figma Make
│   ├── imports/
│   │   └── pasted_text/
│   │       └── uiux-wireframes.md   ← daftar task UI/UX dari Figma
│   └── styles/
│       ├── index.css         ← import aggregator semua CSS
│       ├── theme.css         ← CSS custom properties / design tokens
│       ├── fonts.css         ← Google Fonts import
│       ├── tailwind.css      ← Tailwind directives
│       └── globals.css       ← (kosong saat ini)
├── index.html                ← HTML entry, mount ke #root
├── vite.config.ts            ← Vite config (figma resolver + @ alias)
├── postcss.config.mjs        ← PostCSS config
├── package.json              ← dependencies
└── pnpm-workspace.yaml       ← workspace config
```

---

## Arsitektur Halaman (V1 — Monolith)

Seluruh halaman publik ada di satu file `App.tsx`. Urutan section:

```
App
├── <nav>           Navbar (fixed, transparent → solid on scroll)
├── <section>       Hero (ParticleCanvas + headline + CTA)
├── <div>           Manifesto (pinned scroll, 10 statements)
├── <section>       The Challenge (3 cards: Gov / Enterprise / Community)
├── <div>           The Shift (pinned scroll, 5 words)
├── <section>       Living Architecture (NodeNetworkSVG interaktif)
├── <section>       Selected Deployments (5 region cards)
├── <div>           Philosophy (pinned scroll, 7 statements)
├── <section>       Careers (accordion 4 roles + application stepper)
├── <section>       Contact (form dengan validasi)
└── <footer>        Footer
```

### Sub-components di App.tsx
- `ParticleCanvas` — canvas animasi partikel (75 titik + garis koneksi)
- `NodeNetworkSVG` — SVG interaktif node network (7 node, 10 edge)
- `usePinnedScroll` — custom hook untuk scroll-pinned sections
- `SectionLabel` — komponen label section kecil berulang

---

## Rencana Arsitektur V2 (Target)

```
src/
├── app/
│   ├── App.tsx              ← hanya router + layout shell
│   ├── pages/
│   │   ├── Home.tsx
│   │   └── Careers.tsx      ← halaman careers terpisah
│   ├── sections/            ← dipecah per section
│   │   ├── Hero/
│   │   ├── Manifesto/
│   │   ├── Challenge/
│   │   ├── Shift/
│   │   ├── Architecture/
│   │   ├── Deployments/
│   │   ├── Philosophy/
│   │   └── Contact/
│   ├── components/
│   │   ├── ui/              ← shadcn/ui (tidak diubah)
│   │   ├── shared/          ← SectionLabel, dll
│   │   └── canvas/          ← ParticleCanvas, NodeNetworkSVG
│   └── data/                ← data constants dipindah ke sini
│       ├── manifesto.ts
│       ├── philosophy.ts
│       ├── challenges.ts
│       ├── deployments.ts
│       └── careers.ts
├── hooks/
│   └── usePinnedScroll.ts
└── styles/
```

---

## Konfigurasi Penting

### Path Alias
```ts
// vite.config.ts
'@' → './src'
```

### Figma Asset Resolver
Vite plugin kustom untuk resolve `figma:asset/filename` → `src/assets/filename`

### CSS Variables (tema)
Didefinisikan di `src/styles/theme.css` — gunakan selalu melalui CSS variables, bukan hardcode hex di luar `theme.css`.
