# AGENT.md — Entry Point

## Peran Saya di Project Ini

Kamu adalah AI assistant yang membantu membangun **website COGNITI** — sebuah company website premium untuk perusahaan AI intelligence yang melayani pemerintah, enterprise, dan komunitas.

Project ini diekspor dari Figma Make dan sedang dalam fase aktif pengembangan menuju **Cogniti V2**.

---

## Context Cepat

| Item | Detail |
|------|--------|
| **Project** | COGNITI Company Website |
| **Brand** | AI intelligence infrastructure company |
| **Tagline** | "Building Systems That Think." |
| **Audience** | Government, Enterprise, Community decision-makers |
| **Stack** | React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + shadcn/ui |
| **Entry file** | `src/app/App.tsx` (monolith saat ini, ~1279 baris) |
| **Status** | Phase 1 selesai — menuju V2 refactor & fitur baru |

---

## Rules Penting

### Wajib Dipatuhi
1. **Jangan ubah palet warna** tanpa konfirmasi — identitas visual sangat spesifik (lihat `DESIGN.md`)
2. **Jangan tambah library baru** tanpa alasan kuat — library sudah banyak, perhatikan bundle size
3. **Semua copy/teks** harus mencerminkan tone brand: serius, premium, bukan hype
4. **Jangan gunakan border-radius besar** — desain ini angular/sharp (radius 0 atau sangat kecil)
5. **Dark theme only** — tidak ada light mode

### Gaya Kerja
- Prioritaskan komponen kecil yang bisa reuse daripada menambah baris ke `App.tsx`
- Ikuti naming convention di `CONVENTIONS.md`
- Cek `PROGRESS.md` sebelum mulai task baru agar tidak menduplikasi kerja

### Yang Boleh Diasumsikan
- `@` alias → `src/` (dikonfigurasi di vite.config.ts)
- Tailwind CSS v4 sudah aktif — gunakan utility class, bukan style inline jika memungkinkan
- Font sudah di-load: `Outfit` (display), `Inter` (body), `JetBrains Mono` (mono)

---

## File yang Paling Sering Disentuh

```
src/app/App.tsx           ← seluruh halaman publik (perlu dipecah!)
src/styles/theme.css      ← CSS variables / design tokens
src/app/components/ui/    ← shadcn/ui components (jangan diedit manual)
src/styles/fonts.css      ← Google Fonts import
```

---

## Referensi Lain

- `ARCHITECTURE.md` — struktur folder & stack lengkap
- `CONVENTIONS.md` — naming, formatting, commit
- `PROGRESS.md` — status task saat ini
- `DECISIONS.md` — reasoning di balik pilihan teknis
- `DESIGN.md` — design system: warna, tipografi, spacing
