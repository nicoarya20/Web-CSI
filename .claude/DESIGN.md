# DESIGN.md — Design System COGNITI

## Identitas Brand

**Nama:** COGNITI  
**Tagline:** "Building Systems That Think."  
**Tone:** Serius · Premium · Intelektual · Tidak hype  
**Referensi visual:** Apple Vision Pro, OpenAI, Tesla AI, Anduril, Stripe Sessions, Nothing  
**Karakter:** Dark tech premium — angular, presisi, tidak playful

---

## Color Palette

### Warna Utama

| Token CSS | Hex | Tailwind class | Kegunaan |
|-----------|-----|----------------|----------|
| `--background` | `#050816` | `bg-background` | Background utama — near-black navy |
| `--foreground` | `#ffffff` | `text-foreground` | Teks utama — pure white |
| `--primary` | `#00D8FF` | `text-primary`, `bg-primary` | Accent cyan — elemen interaktif, highlight, glow |
| `--primary-foreground` | `#050816` | — | Teks di atas primary (button filled) |
| `--muted-foreground` | `#AAB4C0` | `text-muted-foreground` | Teks sekunder — body copy, deskripsi |
| `--accent` | `#8F5CFF` | `text-accent` | Rare accent purple — **maks 5% visual area** |
| `--card` | `#0a0f24` | `bg-card` | Card background — sedikit lebih terang dari BG |
| `--muted` | `#0d1228` | `bg-muted` | Input background, muted surface |
| `--secondary` | `#0f1630` | `bg-secondary` | Surface sekunder |
| `--destructive` | `#d4183d` | `text-destructive` | Error state, validasi gagal |
| `--border` | `rgba(0,216,255,0.12)` | `border-border` | Border default (primary dengan opacity rendah) |
| `--ring` | `rgba(0,216,255,0.4)` | — | Focus ring |

### Warna Tambahan (inline, belum jadi token)
```
rgba(0,216,255,0.05)    ← glow overlay sangat subtle
rgba(0,216,255,0.08)    ← border sangat subtle
rgba(0,216,255,0.18)    ← edge SVG node network (idle)
rgba(0,216,255,0.3)     ← glow medium
rgba(0,216,255,0.55)    ← partikel canvas
```

### Aturan Warna
- **Jangan** hardcode hex warna di luar `theme.css` jika sudah punya token
- Primary (`#00D8FF`) boleh dipakai bebas — ini warna dominan accent
- Accent purple (`#8F5CFF`) **maksimal 5%** dari total visual — rare emphasis saja
- Teks body mayoritas `#AAB4C0` (muted), bukan pure white — agar tidak terlalu harsh

---

## Typography

### Font Families

```
Outfit       → Display/Heading — weight: 200, 300, 400, 500, 600, 700
Inter        → Body text       — weight: 300, 400, 500
JetBrains Mono → Labels, tags, metadata — weight: 400, 500
```

### Konstanta di Code
```tsx
const DISPLAY = { fontFamily: "'Outfit', sans-serif" } as const;
const MONO    = { fontFamily: "'JetBrains Mono', monospace" } as const;
const BODY    = { fontFamily: "'Inter', sans-serif" } as const;
```

### Type Scale (Referensi)

| Element | Font | Size | Weight | Keterangan |
|---------|------|------|--------|------------|
| Hero headline | Outfit | `clamp(2.8rem, 8vw, 6.5rem)` | 300 | Very large, fluid |
| Section headline | Outfit | `clamp(2rem, 5vw, 3.5rem)` | 300 | Fluid |
| Subheadline | Outfit | `clamp(1rem, 2vw, 1.2rem)` | 300 | |
| Card headline | Outfit | `clamp(1.1rem, 2vw, 1.4rem)` | 400 | |
| Body copy | Inter | `14px–16px` | 300–400 | |
| Nav links | Inter | `13px` | 400 | `letterSpacing: 0.06em` |
| Section label | JetBrains Mono | `10px` | 400 | `letterSpacing: 0.4em`, UPPERCASE |
| Tags / badges | JetBrains Mono | `9px–11px` | 400 | `letterSpacing: 0.1–0.35em`, UPPERCASE |
| Brand name "COGNITI" | Outfit | `13px` | 600 | `letterSpacing: 0.22em` |

### Letter Spacing Rules
- Brand name: `0.22em`
- Section labels (mono): `0.35–0.45em`
- Tags/metadata: `0.1–0.2em`
- Nav links: `0.06em`
- Body: default / `0`

---

## Spacing & Layout

### Container
```
max-w-7xl   → Section lebar penuh (≈ 1280px)
max-w-5xl   → Careers, Contact (≈ 1024px)
max-w-4xl   → Manifesto text (≈ 896px)
max-w-3xl   → Philosophy text (≈ 768px)
px-6        → Side padding default
lg:px-12    → Padding lebih lebar di large screen
```

### Section Padding
```
py-28       → Section normal (≈ 112px atas + bawah)
```

### Grid
```
grid-cols-3 md:grid-cols-3  → Challenge, Deployments
grid-cols-2                 → Form fields, Careers detail
```

---

## Border & Shape

- **Border radius:** Hampir tidak ada — angular/sharp adalah identitas
  - `--radius: 0.625rem` hanya untuk komponen shadcn/ui yang memang rounded (badge, avatar, dll)
  - Card, panel, input: **radius 0** (sharp corners)
- **Border style:** Tipis, warna primary dengan opacity rendah
  ```css
  border: 1px solid rgba(0,216,255,0.08)   /* sangat subtle */
  border: 1px solid rgba(0,216,255,0.15)   /* normal */
  border: 1px solid rgba(0,216,255,0.3)    /* hover/active */
  border: 1px solid rgba(0,216,255,0.5)    /* CTA button */
  ```

---

## Efek Visual

### Glow
```css
/* Box shadow glow */
box-shadow: 0 0 40px rgba(0,216,255,0.2);    /* subtle */
box-shadow: 0 0 60px rgba(0,216,255,0.3);    /* medium */

/* Background glow overlay */
background: radial-gradient(ellipse 80% 60% at 50% 60%, rgba(0,216,255,0.04), transparent 70%);
```

### Card Hover
```tsx
// Background shift
background: hoveredIdx === i ? "#0d1530" : "#0a0f24"
// Border intensify
border: `1px solid ${hoveredIdx === i ? "rgba(0,216,255,0.3)" : "rgba(0,216,255,0.08)"}`
// Slight scale
transform: hoveredIdx === i ? "scale(1.015)" : "scale(1)"
transition: "all 0.3s ease"
```

### Particle Canvas
- 75 partikel, warna `rgba(0,216,255,0.55)`
- Kecepatan: `±0.45` px per frame
- Radius partikel: `0.3–1.5px`
- Koneksi terbentuk jika jarak < 120px, opacity proporsional ke jarak
- Z-index: below content, opacity container: 35%

---

## Animasi

### Pinned Scroll Sections
- Manifesto: 10 steps × 100vh = 1000vh total scroll
- The Shift: 5 steps × 100vh = 500vh
- Philosophy: 8 steps × 100vh = 800vh (7 statements + CTA)

### Transitions
```css
/* Text fade (pinned scroll) */
transition: opacity 0.6s ease, transform 0.6s ease;

/* Hover effects */
transition: all 0.3s ease;
transition: stroke 0.3s, stroke-width 0.3s;  /* SVG edges */
transition: fill 0.3s;                        /* SVG nodes */
transition: color 0.3s;                       /* SVG labels */
```

### Scrollbar Custom
```css
::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: #050816; }
::-webkit-scrollbar-thumb { background: rgba(0,216,255,0.2); border-radius: 2px; }
::-webkit-scrollbar-thumb:hover { background: rgba(0,216,255,0.4); }
```

---

## Komponen Shadcn/ui yang Tersedia

Seluruh komponen berikut ada di `src/app/components/ui/`:

```
accordion      alert          alert-dialog   aspect-ratio
avatar         badge          breadcrumb     button
calendar       card           carousel       chart
checkbox       collapsible    command        context-menu
dialog         drawer         dropdown-menu  form
hover-card     input          input-otp      label
menubar        navigation-menu pagination    popover
progress       radio-group    resizable      scroll-area
select         separator      sheet          sidebar
skeleton       slider         sonner         switch
table          tabs           textarea       toggle
toggle-group   tooltip
```

Gunakan komponen ini sebelum membuat custom — tapi pastikan styling disesuaikan dengan dark theme COGNITI.

---

## Non-Negotiable Rules Desain

1. **Tidak ada nama produk internal** yang disebutkan di copy publik
2. **Tidak ada screenshot dashboard** nyata di website publik
3. **Tidak ada pricing** yang ditampilkan
4. **Tidak ada foto wajah tim** tanpa persetujuan
5. **Warna accent purple** maksimal 5% dari total visual
6. **Semua teks harus lolos WCAG 2.1 AA** — cek contrast ratio sebelum deploy
7. **Touch target mobile** minimum 44×44px untuk semua interactive element
