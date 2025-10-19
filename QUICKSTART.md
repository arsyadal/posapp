# 🚀 Quick Start Guide

Panduan cepat untuk menjalankan aplikasi POS dalam waktu singkat.

## ⚡ 5 Menit Setup

### 1️⃣ Install Dependencies (1 menit)

```bash
npm install
```

### 2️⃣ Setup Supabase (2 menit)

1. Buat akun di [supabase.com](https://supabase.com)
2. Buat project baru
3. Copy Project URL dan API Key
4. Buat file `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxxxx...
SUPABASE_SERVICE_ROLE_KEY=eyJxxxxx...
```

5. Jalankan SQL migration:
   - Buka Supabase Dashboard → SQL Editor
   - Copy isi `supabase/migrations/001_initial_schema.sql`
   - Paste dan Run

6. Setup Storage untuk gambar produk:
   - Buka Supabase Dashboard → SQL Editor
   - Copy isi `supabase/setup-storage.sql`
   - Paste dan Run

### 3️⃣ Buat User Admin (1 menit)

Di Supabase Dashboard:
1. Authentication → Users → Add User
2. Email: `admin@posapp.com`
3. Password: `admin123`
4. Auto Confirm User: ✅

### 4️⃣ Jalankan Aplikasi (1 menit)

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000)

Login dengan:
- Email: `admin@posapp.com`
- Password: `admin123`

## ✅ Selesai!

Anda sekarang bisa:
- ✨ Tambah kategori dan produk (dengan upload gambar!)
- 🛒 Gunakan POS untuk transaksi
- 📊 Lihat laporan penjualan
- 🖼️ Upload gambar produk (max 2MB)

---

## 🎯 Next Steps

### Enable Realtime (Opsional)

Supabase Dashboard → Database → Replication
Enable untuk: `orders`, `order_items`, `products`, `categories`

### Setup Midtrans (Opsional)

Untuk payment gateway digital:

1. Daftar di [midtrans.com](https://midtrans.com)
2. Ambil Server Key dan Client Key
3. Tambahkan ke `.env.local`:

```env
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=SB-Mid-client-xxxxx
MIDTRANS_SERVER_KEY=SB-Mid-server-xxxxx
MIDTRANS_IS_PRODUCTION=false
```

---

## 📖 Full Documentation

- [README.md](./README.md) - Dokumentasi lengkap
- [DEVELOPMENT.md](./DEVELOPMENT.md) - Development guide
- [CONTRIBUTING.md](./CONTRIBUTING.md) - Contribution guide

## ❓ Masalah?

### Error: "Invalid API Key"
✅ Periksa `.env.local`, pastikan SUPABASE_URL dan SUPABASE_ANON_KEY benar

### Error: "Cannot connect to database"
✅ Pastikan SQL migration sudah dijalankan di Supabase

### Error: "Login failed"
✅ Pastikan user sudah dibuat di Supabase Authentication

### Realtime tidak berfungsi
✅ Enable Realtime di Supabase Dashboard → Database → Replication

---

**Happy coding! 🎉**

