# Bahas/Gadget

Situs review dan berita gadget — Next.js 16, Prisma 7, database Supabase.

Situs publik (https://bahasgadget.com) adalah **situs statis** di Cloudflare
(gratis, tanpa batas request). Admin dan API hanya berjalan di komputer lokal.

## Persiapan (sekali)

1. `npm install`
2. Buat `.env.local` (lihat `.env.example`): `DATABASE_URL`, `DIRECT_URL`,
   `ADMIN_SECRET`, `NEXT_PUBLIC_SITE_URL=https://bahasgadget.com`, dan kunci Supabase
   (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`).
3. `npx wrangler login` — login ke akun Cloudflare.

## Mengelola konten

```
npm run dev
```

Buka http://localhost:3000/admin untuk menambah atau mengubah artikel dan gadget.
API untuk agent (`/api/content/...`, lihat `AGENT_GUIDE.md`) juga hanya ada di
`http://localhost:3000`.

Perubahan masuk ke database, tapi **baru tampil di bahasgadget.com setelah publish**.

## Publish ke bahasgadget.com

```
npm run deploy:static
```

Perintah ini membangun semua halaman dari database ke folder `out/`, lalu
mengunggahnya ke Cloudflare (Worker `bahasgadget-web`). Untuk build saja tanpa
upload: `npm run build:static`.

Catatan:
- Halaman daftar (`/gadgets`, `/articles`, `/rankings`, `/cari`, `/compare`,
  `/reviews`) memuat semua item yang dipublikasikan lalu menyaring di browser.
  Ini cocok untuk ratusan item; kalau sudah ribuan, perlu indeks JSON terpisah.
- Paket gratis Cloudflare membatasi 20.000 file per versi.
- `www.bahasgadget.com` dialihkan ke `bahasgadget.com` oleh Worker kecil di
  `cloudflare/www-redirect` (deploy sekali:
  `npx wrangler deploy -c cloudflare/www-redirect/wrangler.jsonc`).
