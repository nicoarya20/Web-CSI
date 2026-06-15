# CONVENTIONS.md — Naming, Style, Format

## File & Folder Naming

| Tipe | Konvensi | Contoh |
|------|----------|--------|
| React component | PascalCase | `HeroSection.tsx`, `NodeNetworkSVG.tsx` |
| Hook | camelCase dengan prefix `use` | `usePinnedScroll.ts`, `useMobile.ts` |
| Utility/helper | camelCase | `utils.ts`, `formatDate.ts` |
| Data constants | camelCase | `manifesto.ts`, `careers.ts` |
| CSS files | kebab-case | `theme.css`, `fonts.css` |
| Folder | kebab-case | `components/ui/`, `pasted_text/` |

---

## Komponen React

### Struktur File
```tsx
// 1. Imports
import { useState } from "react";
import { Button } from "@/app/components/ui/button";

// 2. Types / interfaces (jika ada)
type Props = { ... }

// 3. Constants lokal (jika spesifik komponen ini)
const LOCAL_CONST = ...

// 4. Komponen utama
export default function ComponentName({ prop }: Props) {
  // hooks di atas
  // handlers di bawah hooks
  // return JSX
}

// 5. Sub-components (jika kecil dan hanya dipakai di sini)
function SubComponent() { ... }
```

### Naming Komponen
- **Section** besar → `[Name]Section` (contoh: `HeroSection`, `CareersSection`)
- **Canvas/grafis** → deskriptif (contoh: `ParticleCanvas`, `NodeNetworkSVG`)
- **Shared UI** → deskriptif singkat (contoh: `SectionLabel`, `ImageWithFallback`)

---

## TypeScript

- Prefer `type` daripada `interface` untuk props sederhana
- Selalu type props yang diterima komponen
- Gunakan `as const` untuk data array/objek yang tidak berubah
- Hindari `any` — gunakan `unknown` jika terpaksa

```ts
// Benar
const ITEMS = [...] as const;
type Props = { title: string; children: React.ReactNode };

// Hindari
const items: any[] = [...];
```

---

## Styling — Tailwind CSS v4

### Urutan Prioritas
1. **Tailwind utility classes** — default untuk layout, spacing, typography
2. **CSS variables** (dari `theme.css`) — untuk warna brand
3. **Inline style** — hanya untuk nilai dinamis (misal: opacity berdasarkan state)
4. **Inline style hardcode** — hindari, kecuali font-family (lihat catatan di bawah)

### Font Family
Saat ini pakai inline style untuk font families karena disetup sebagai konstanta:
```tsx
const DISPLAY = { fontFamily: "'Outfit', sans-serif" } as const;
const MONO    = { fontFamily: "'JetBrains Mono', monospace" } as const;
const BODY    = { fontFamily: "'Inter', sans-serif" } as const;
```
Saat refactor, pindahkan ke CSS classes atau Tailwind config.

### Warna — Selalu gunakan token dari `theme.css`
```tsx
// Benar (via Tailwind token atau CSS var)
className="text-primary bg-background border-border"
style={{ color: "var(--primary)" }}

// Benar untuk kasus dinamis (yang belum punya Tailwind token)
style={{ color: "#AAB4C0" }}  // ← muted text, tapi idealnya via token

// Hindari hardcode warna di luar theme.css
```

### Responsive
Gunakan breakpoint Tailwind standar:
- `sm` → 640px
- `md` → 768px
- `lg` → 1024px
- `xl` → 1280px
- `2xl` → 1536px

---

## Data Constants

Semua data statis (manifesto, careers, deployments, dll) harus:
1. Uppercase snake_case untuk nama konstanta: `MANIFESTO`, `CAREERS`, `SHIFT_WORDS`
2. Diletakkan di awal file atau dipindah ke `src/app/data/`
3. Gunakan `as const` untuk type safety

```ts
const MANIFESTO = [
  "Intelligence is not what you know.",
  ...
] as const;
```

---

## Commit Message Format

```
<type>(<scope>): <deskripsi singkat>

[opsional body]
```

### Types
| Type | Kapan dipakai |
|------|---------------|
| `feat` | Fitur baru |
| `fix` | Bug fix |
| `refactor` | Restrukturisasi tanpa perubahan perilaku |
| `style` | Perubahan visual/CSS saja |
| `chore` | Config, dependencies, tooling |
| `docs` | Dokumentasi |
| `perf` | Optimisasi performa |

### Scope (opsional tapi disarankan)
`hero`, `careers`, `contact`, `nav`, `theme`, `canvas`, `deps`, dll

### Contoh
```
feat(contact): tambah validasi email real-time
fix(hero): particle canvas tidak resize saat orientation change
refactor(app): pecah App.tsx menjadi section components terpisah
style(nav): solid background saat scroll lebih smooth
chore(deps): upgrade motion ke 12.x
```

---

## Animasi & Interaksi

- **Pinned scroll sections** → gunakan `usePinnedScroll` hook
- **Hover states** → CSS transition, bukan JS-based jika memungkinkan
- **Duration standar**: fast `0.2s`, normal `0.3s`, slow `0.5–0.6s`
- **Easing**: `ease`, `ease-in-out` untuk most cases
- **Jangan** pakai `transition-all` terlalu luas — specify properti yang berubah

---

## Komentar Kode

Minimalis. Hanya tulis komentar jika:
- Menjelaskan **kenapa** bukan **apa**
- Ada workaround non-obvious
- Perilaku yang akan mengejutkan pembaca

Gunakan format separator untuk section besar (sudah ada di App.tsx):
```tsx
/* ─── Section Name ───────────────────────────────── */
```
