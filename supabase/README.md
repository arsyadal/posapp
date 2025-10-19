# Supabase Setup

## Database Schema

Aplikasi ini menggunakan Supabase sebagai backend dengan schema sebagai berikut:

### Tables

1. **categories** - Kategori produk
2. **products** - Produk/menu
3. **orders** - Transaksi pembelian
4. **order_items** - Item dalam transaksi

## Setup Instructions

### 1. Buat Project di Supabase

1. Kunjungi [https://supabase.com](https://supabase.com)
2. Buat akun atau login
3. Buat project baru
4. Tunggu hingga project selesai dibuat

### 2. Jalankan Migrations

1. Buka SQL Editor di Supabase Dashboard
2. Copy isi file `migrations/001_initial_schema.sql`
3. Paste dan jalankan query tersebut

### 3. Setup Authentication

1. Di Supabase Dashboard, buka **Authentication** > **Providers**
2. Enable **Email** provider
3. Buat user admin:
   - Buka **Authentication** > **Users**
   - Klik **Add User**
   - Email: `admin@posapp.com`
   - Password: `admin123`
   - Confirm password: `admin123`

### 4. Setup Storage (Opsional)

Untuk menyimpan gambar produk:

1. Buka **Storage** di Supabase Dashboard
2. Buat bucket baru dengan nama `product-images`
3. Set bucket menjadi **Public**
4. Update policy untuk allow public read

### 5. Get API Keys

1. Buka **Settings** > **API**
2. Copy:
   - Project URL
   - anon public key
   - service_role key (keep this secret!)

### 6. Update Environment Variables

Buat file `.env.local` di root project:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

## Realtime Setup

Untuk enable realtime updates:

1. Di Supabase Dashboard, buka **Database** > **Replication**
2. Enable realtime untuk tables:
   - orders
   - order_items
   - products
   - categories

## Testing

Setelah setup selesai, test dengan:

1. Jalankan `npm install`
2. Jalankan `npm run dev`
3. Buka http://localhost:3000
4. Login dengan admin credentials yang sudah dibuat

