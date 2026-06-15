# Workflow: Commit & Push Otomatis

Instruksi ini digunakan setiap kali selesai melakukan perubahan kode (fitur, fix, refactor, dsb).
Ikuti langkah-langkah berikut secara berurutan. Jangan lanjut ke langkah berikutnya jika langkah sebelumnya gagal.

## 1. Cek status perubahan
```bash
git status
git diff --stat
```
Pastikan kamu tahu file apa saja yang berubah dan ringkasan perubahannya.

## 2. Jalankan build
```bash
bun run build
```
- **Jika build GAGAL**: berhenti di sini. Laporkan error build ke user, jangan lanjut commit/push. Perbaiki error jika diminta, lalu ulangi langkah ini.
- **Jika build BERHASIL**: lanjut ke langkah 3.

## 3. Tentukan ringkasan perubahan
Buat ringkasan singkat berdasarkan `git diff`, misalnya:
- `fix: perbaiki endpoint block-user agar transactional`
- `feat: tambah soft delete pada User model`
- `refactor: pecah dashboard.tsx menjadi beberapa komponen`

Gunakan format [Conventional Commits](https://www.conventionalcommits.org/):
`<type>(<scope>): <deskripsi singkat>`

Type yang umum dipakai: `feat`, `fix`, `refactor`, `chore`, `docs`, `style`, `test`, `perf`.

## 4. Buat branch baru sesuai perubahan
Nama branch dibuat dari `<type>/<deskripsi-singkat-kebab-case>`, contoh:
```bash
git checkout -b fix/block-user-transactional
```
atau
```bash
git checkout -b feat/soft-delete-user-model
```

> Jika sedang berada di branch `main`/`develop`, **wajib** buat branch baru sebelum commit.
> Jika sudah di branch feature yang relevan, boleh commit langsung tanpa branch baru.

## 5. Commit perubahan
```bash
git add .
git commit -m "<type>(<scope>): <deskripsi singkat>" -m "<detail tambahan jika perlu>"
```

Contoh:
```bash
git add .
git commit -m "fix(api): jadikan block-user endpoint transactional" \
  -m "Bungkus update status user dan penulisan audit log dalam satu prisma.\$transaction agar konsisten jika salah satu gagal."
```

## 6. Push ke branch baru sesuai perubahan
```bash
git push -u origin <nama-branch>
```

Contoh:
```bash
git push -u origin fix/block-user-transactional
```

## 7. Ringkasan ke user
Setelah selesai, beri tahu user:
- Status build (berhasil)
- Nama branch yang dibuat/digunakan
- Commit message yang dipakai
- Link/instruksi untuk membuat PR (jika diketahui remote URL-nya)

---

## Aturan tambahan
- Jangan pernah commit jika `bun run build` gagal.
- Jangan commit ke `main`/`develop` secara langsung — selalu lewat branch terpisah.
- Jika perubahan menyentuh banyak area sekaligus (misal: fix bug + tambah fitur), pertimbangkan untuk split menjadi beberapa commit/branch terpisah.
- Pesan commit dan nama branch boleh dalam bahasa Inggris meskipun komunikasi sehari-hari pakai Bahasa Indonesia, agar konsisten dengan konvensi git pada umumnya.