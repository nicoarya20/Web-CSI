# DECISIONS.md — Kenapa Pilih A bukan B

Dokumen ini mencatat keputusan arsitektur dan desain yang non-obvious, agar tidak perlu diulang diskusinya.

---

## Teknis

### 1. Vite bukan Next.js
**Pilihan:** Vite 6 + React SPA  
**Bukan:** Next.js / Remix

**Alasan:**
- Project diekspor dari Figma Make yang generate Vite setup
- Website ini company profile statis — tidak butuh SSR/SSG untuk fungsionalitas V1
- Bundle size lebih ringan untuk SPA murni
- Tidak butuh API routes (backend akan terpisah jika diperlukan)

**Trade-off yang diterima:** SEO terbatas (SPA), tapi bisa diatasi dengan static prerender atau pindah ke Astro/Next.js di masa depan jika SEO menjadi prioritas.

---

### 2. Tailwind CSS v4 bukan v3
**Pilihan:** Tailwind CSS v4 (via `@tailwindcss/vite`)  
**Bukan:** Tailwind v3 dengan `tailwind.config.js`

**Alasan:**
- Figma Make menggunakan v4 secara default
- v4 lebih cepat (native CSS, tidak butuh PostCSS heavy lifting)
- CSS variables langsung terintegrasikan via `@theme inline`

**Trade-off:** Beberapa plugin Tailwind v3 belum kompatibel dengan v4. Avoid pake plugin Tailwind community yang belum update.

---

### 3. Satu file App.tsx (monolith) untuk V1
**Pilihan:** Semua section dalam 1 file `App.tsx`  
**Bukan:** Dipecah dari awal

**Alasan:**
- Figma Make menggenerate dalam satu file — lebih cepat untuk V1 launch
- Lebih mudah review keseluruhan desain dalam satu context
- Hindari premature abstraction sebelum struktur jelas

**Kapan akan diubah:** Phase 3 — setelah wireframe V2 selesai dan struktur section sudah final.

---

### 4. shadcn/ui bukan MUI sebagai komponen utama
**Pilihan:** shadcn/ui (Radix UI primitives)  
**Bukan:** MUI (Material UI) sebagai sistem utama

**Alasan:**
- shadcn/ui menghasilkan output yang lebih mudah dikustomisasi secara visual
- MUI membawa opinionated styling yang sulit di-override untuk dark premium look seperti ini
- MUI v7 tetap terinstall (mungkin untuk icon atau komponen spesifik), tapi bukan fondasi utama

---

### 5. Inline style untuk font family
**Pilihan:** `const DISPLAY = { fontFamily: "'Outfit', sans-serif" } as const`  
**Bukan:** Tailwind `font-display` class atau CSS class

**Alasan:**
- Warisan dari Figma Make code generation
- Konsisten digunakan di seluruh file — refactor belum diprioritaskan

**Rencana:** Pindah ke Tailwind font config atau CSS variables saat refactor Phase 3.

---

### 6. Canvas API untuk ParticleCanvas
**Pilihan:** Raw HTML Canvas API  
**Bukan:** Three.js / WebGL / CSS animation

**Alasan:**
- 75 partikel + garis koneksi → tidak butuh Three.js (overhead terlalu besar)
- Canvas API cukup untuk efek ini
- Lebih ringan untuk performa mobile
- ResizeObserver sudah dihandle — responsive tanpa library tambahan

---

### 7. SVG inline untuk NodeNetworkSVG
**Pilihan:** SVG inline dengan React state untuk interaktivitas  
**Bukan:** Canvas, Three.js, atau library grafik

**Alasan:**
- 7 node + 10 edge — sangat sederhana, SVG sudah cukup
- Mudah dikustomisasi dengan hover state via React `useState`
- Aksesibel dan scalable tanpa pixel blur

**Catatan:** Wireframe V2 menyebutkan kemungkinan upgrade ke 3D (Three.js) dengan SVG fallback untuk mobile.

---

### 8. Scroll-based animation via `usePinnedScroll` (native scroll events)
**Pilihan:** Custom hook dengan `window.addEventListener('scroll')`  
**Bukan:** GSAP ScrollTrigger / Framer Motion viewport hooks

**Alasan:**
- V1 mengutamakan kesederhanaan dan kecepatan launch
- Native scroll event dengan `passive: true` sudah cukup performa

**Rencana:** V2 akan menggunakan GSAP ScrollTrigger untuk animasi yang lebih kaya (sesuai wireframe motion spec).

---

## Desain

### 9. Dark theme only, tidak ada light mode
**Alasan:**
- Brand COGNITI = intelligence, premium, serius — bukan playful atau consumer-facing
- Dark tech aesthetic selaras dengan referensi visual (Apple Vision Pro, Anduril, Stripe Sessions)
- Light mode akan mengubah karakter brand secara fundamental

---

### 10. Sharp corners (0 atau minimal border-radius)
**Alasan:**
- Angular/geometric aesthetic = presisi, teknologi, tidak "lunak"
- Referensi brand (Anduril, Tesla AI) menggunakan sharp UI
- `--radius: 0.625rem` di theme hanya untuk komponen shadcn/ui internal yang dibutuhkan, bukan untuk card/panel utama

---

### 11. Cyan (#00D8FF) sebagai primary accent, bukan biru atau hijau
**Alasan:**
- Cyan = data, intelligence, digital — bukan "corporate blue" (sudah terlalu umum)
- Kontras baik di atas dark background (#050816)
- Cukup berbeda dari kompetitor AI yang banyak pakai biru/ungu

**Rule penting:** Purple (#8F5CFF) hanya boleh muncul maksimal 5% dari total visual area — ini rare accent, bukan secondary color.

---

### 12. Tiga font families
**Display (Outfit):** Headline, brand name, CTA — geometris, clean, premium  
**Body (Inter):** Body text, deskripsi — readable, familiar, netral  
**Mono (JetBrains Mono):** Label, tag, section marker, kode — technical aesthetic

**Alasan kombinasi ini:** Menciptakan visual hierarchy yang jelas antara headline (Outfit), copy (Inter), dan technical/metadata (JetBrains Mono). Sangat lazim di tech/AI company branding high-end.
