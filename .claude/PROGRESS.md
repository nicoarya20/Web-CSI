# PROGRESS.md — Status Task

> Update file ini setiap ada perubahan status.
> Format: `[x]` done · `[-]` in progress · `[ ]` backlog

---

## Phase 1 — V1 Launch (Selesai)

### Struktur & Setup
- [x] Setup project dari Figma Make export
- [x] Konfigurasi Vite + TypeScript + Tailwind CSS v4
- [x] Integrasi shadcn/ui (40+ komponen terinstall)
- [x] Import Google Fonts (Outfit, Inter, JetBrains Mono)
- [x] CSS design tokens di `theme.css`
- [x] `@` path alias

### Halaman Publik (App.tsx)
- [x] Navbar (transparan → solid on scroll, mobile hamburger)
- [x] Hero section (ParticleCanvas + headline + dual CTA)
- [x] Manifesto section (pinned scroll, 10 statements)
- [x] The Challenge section (3 cards: Gov/Enterprise/Community)
- [x] The Shift section (pinned scroll, 5 kata morph)
- [x] Living Architecture section (NodeNetworkSVG interaktif)
- [x] Selected Deployments section (5 region cards + hover)
- [x] Philosophy section (pinned scroll, 7 statements → CTA)
- [x] Careers section (accordion 4 roles + stepper)
- [x] Contact section (form + validasi + state management)
- [x] Footer

---

## Phase 2 — UI/UX Design V2 (In Progress)

> Status berdasarkan `src/imports/pasted_text/uiux-wireframes.md`

### Design Foundation
- [ ] Mood board & visual reference (referensi: Apple Vision Pro, OpenAI, Tesla AI, Anduril, Stripe, Nothing)
- [ ] Design token & style guide di Figma (file: Cogniti-V2-DesignSystem)
- [ ] Motion & micro-interaction spec document

### Wireframes per Section
- [ ] Hero Section (desktop & mobile, particle zone annotation)
- [ ] Manifesto Section (storyboard per statement, GSAP timeline ref)
- [ ] The Challenge Section (kinetic typography, hover states)
- [ ] The Shift Section (word morph storyboard frame-by-frame)
- [ ] Living Architecture (3D node concept + SVG fallback)
- [ ] Selected Deployments (card emerge state + hover)
- [ ] Philosophy Section (fade sequence + glow-dot transition)
- [ ] Careers Section (accordion states + application stepper)
- [ ] Contact Section (semua form states: default/focus/error/loading/success)
- [ ] Navbar & Footer (scroll state + mobile drawer)

### UX Documentation
- [ ] Responsive spec per breakpoint (xs/sm/md/lg/xl)
- [ ] Node Network visual concept (3D + SVG fallback design)
- [ ] User flow diagram (5 conversion goals)
- [ ] UI Admin Panel wireframe (Leads + Career Applications)
- [ ] Accessibility & contrast audit (WCAG 2.1 AA)
- [ ] Design QA & developer handoff

---

## Phase 3 — Development V2 (Backlog)

### Refactor
- [ ] Pecah `App.tsx` monolith → section components terpisah
- [ ] Pindahkan data constants ke `src/app/data/`
- [ ] Extract hooks ke `src/hooks/`
- [ ] Setup React Router v7 untuk `/careers` page terpisah
- [ ] Ganti inline style font family dengan Tailwind config

### Animasi (GSAP / Framer Motion)
- [ ] Hero entrance animation
- [ ] Hero → Manifesto dissolve transition
- [ ] Challenge kinetic typography (per kata)
- [ ] Shift word morph (GSAP)
- [ ] Deployments card emerge on scroll
- [ ] Philosophy → Contact glow transition

### Fitur Baru
- [ ] Backend contact form (integrasi email / API)
- [ ] Admin panel: Leads management
- [ ] Admin panel: Career Applications management
- [ ] Analytics/tracking (PostHog) — events: `cta_request_meeting_click`, `contact_form_submit`, `career_apply_click`, `deployment_card_view`, `scroll_depth_75`, `inquiry_type_selected`
- [ ] `/careers` halaman terpisah
- [ ] `/contact` halaman terpisah

### Quality
- [ ] Reduced motion support (prefers-reduced-motion)
- [ ] Mobile touch target audit (min 44px)
- [ ] Node Network SVG fallback untuk mobile/low-end device
- [ ] SEO meta tags
- [ ] OG image

---

## Catatan & Blockers

| Tanggal | Catatan |
|---------|---------|
| 2026-06-15 | Project baru dimulai, V1 sudah live dari Figma Make |
| 2026-06-15 | Contact form masih mock (setTimeout 1800ms), belum ada backend |
| 2026-06-15 | `guidelines/Guidelines.md` masih placeholder, belum diisi |
| 2026-06-15 | React Router sudah terinstall tapi belum digunakan |
| 2026-06-15 | MUI (Material UI) terinstall tapi hampir tidak dipakai di V1 |
