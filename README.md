# User Manager App

Aplikasi CRUD sederhana untuk mengelola data user, dibangun dengan **Vue 3 + Vite**, **Tailwind CSS v4**, **Vue Router**, dan **Axios** yang terhubung ke backend **MockAPI**.

## Fitur

- 📋 Menampilkan daftar user dari MockAPI (dengan search/filter)
- ➕ Form tambah user baru (dengan validasi nama & email)
- 🗑️ Hapus user (dengan dialog konfirmasi)
- 📱 Tampilan responsif (mobile, tablet, desktop) dengan navbar hamburger di layar kecil

## Struktur Folder

```
src/
├── assets/main.css        # import Tailwind CSS
├── components/
│   ├── Layout.vue         # navbar + wrapper halaman
│   └── ConfirmDialog.vue  # modal konfirmasi hapus
├── views/
│   ├── UserList.vue       # halaman daftar user
│   └── AddUser.vue        # halaman form tambah user
├── services/
│   ├── api.js             # instance axios + BASE_URL MockAPI
│   └── userService.js     # fungsi CRUD (get, create, update, delete)
├── router/index.js        # konfigurasi route
├── App.vue
└── main.js
```

## Cara Menjalankan

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Setup MockAPI**
   - Buka https://mockapi.io, buat project baru, lalu buat resource bernama `users` dengan field: `name`, `email`, `phone`, `role`.
   - Salin endpoint yang didapat, misalnya `https://xxxxx.mockapi.io/api`.
   - Buka `src/services/api.js` dan ganti nilai `BASE_URL` dengan endpoint milikmu.

3. **Jalankan project**
   ```bash
   npm run dev
   ```
   Buka `http://localhost:5173`.

4. **Build untuk production**
   ```bash
   npm run build
   ```

## Catatan

Project ini menggunakan **Tailwind CSS v4** (setup via `@tailwindcss/vite`), sehingga tidak memerlukan file `tailwind.config.js` / `postcss.config.js` seperti Tailwind v3 — cukup `@import "tailwindcss";` di `main.css` dan plugin `tailwindcss()` di `vite.config.js`. Ini adalah cara setup resmi terbaru dari Tailwind.
