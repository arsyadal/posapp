# 🛒 POS App - Point of Sale Realtime

Aplikasi Point of Sale (POS) modern untuk Cafe dan Restoran yang dibangun dengan teknologi terkini. Aplikasi ini dilengkapi dengan fitur realtime, payment gateway, dan dashboard analytics yang lengkap.

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-green)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-cyan)

## ✨ Fitur Utama

### 🎯 Fitur Bisnis
- **Point of Sale (Kasir)** - Interface kasir yang mudah digunakan dengan sistem keranjang belanja
- **Manajemen Produk** - CRUD produk dengan kategori, harga, dan stok
- **Manajemen Kategori** - Organisasi produk berdasarkan kategori
- **Laporan Penjualan** - Dashboard analytics dan laporan transaksi lengkap
- **Multi Payment Method** - Mendukung Cash, QRIS, Credit/Debit Card
- **Payment Gateway** - Integrasi dengan Midtrans untuk pembayaran digital
- **Realtime Updates** - Update otomatis untuk order dan produk menggunakan Supabase Realtime

### 🔐 Fitur Teknis
- **Authentication** - Sistem login yang aman dengan Supabase Auth
- **Database Realtime** - PostgreSQL dengan Supabase Realtime
- **State Management** - Zustand untuk cart management
- **Data Fetching** - TanStack React Query dengan caching
- **Form Validation** - React Hook Form + Zod
- **UI Components** - Shadcn UI dengan Radix UI primitives
- **Responsive Design** - Mobile-friendly interface

## 🚀 Teknologi yang Digunakan

### Frontend
- **[Next.js 15](https://nextjs.org/)** - React Framework dengan App Router
- **[React 19](https://react.dev/)** - Frontend Library
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS Framework
- **[Shadcn UI](https://ui.shadcn.com/)** - Re-usable UI Components

### State & Data Management
- **[Zustand](https://zustand-demo.pmnd.rs/)** - Lightweight State Management
- **[TanStack React Query](https://tanstack.com/query/latest)** - Powerful data fetching
- **[React Hook Form](https://react-hook-form.com/)** - Performant form library
- **[Zod](https://zod.dev/)** - TypeScript-first schema validation

### Backend & Database
- **[Supabase](https://supabase.com/)** - Backend as a Service
  - PostgreSQL Database
  - Realtime subscriptions
  - Authentication
  - Row Level Security
  - Storage

### Payment
- **[Midtrans](https://midtrans.com/)** - Payment Gateway Indonesia
  - QRIS
  - GoPay, ShopeePay
  - Credit/Debit Card
  - Virtual Account (BCA, BNI, BRI, dll)

### Deployment
- **[Vercel](https://vercel.com/)** - Hosting & Deployment Platform

## 📋 Prasyarat

Sebelum memulai, pastikan Anda sudah menginstall:

- Node.js 18.x atau lebih baru
- npm, yarn, atau pnpm
- Akun [Supabase](https://supabase.com/) (gratis)
- Akun [Midtrans](https://midtrans.com/) (opsional, untuk payment gateway)

## 🛠️ Instalasi

### 1. Clone Repository

```bash
git clone <repository-url>
cd posapp
```

### 2. Install Dependencies

```bash
npm install
# atau
yarn install
# atau
pnpm install
```

### 3. Setup Environment Variables

Buat file `.env.local` di root project:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Midtrans (Opsional)
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=your_midtrans_client_key
MIDTRANS_SERVER_KEY=your_midtrans_server_key
MIDTRANS_IS_PRODUCTION=false

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Setup Supabase Database

1. Buat project baru di [Supabase Dashboard](https://app.supabase.com/)
2. Buka **SQL Editor**
3. Copy dan jalankan SQL dari file `supabase/migrations/001_initial_schema.sql`
4. Tunggu hingga migration selesai

### 5. Setup Authentication

1. Di Supabase Dashboard, buka **Authentication** > **Providers**
2. Enable **Email** provider
3. Buat user admin:
   - Buka **Authentication** > **Users** > **Add User**
   - Email: `admin@posapp.com`
   - Password: `admin123`
   - Auto Confirm User: **Yes**

### 6. Enable Realtime (Opsional tapi Direkomendasikan)

1. Di Supabase Dashboard, buka **Database** > **Replication**
2. Enable realtime untuk tables berikut:
   - `orders`
   - `order_items`
   - `products`
   - `categories`

### 7. Setup Midtrans (Opsional)

1. Daftar di [Midtrans](https://dashboard.midtrans.com/register)
2. Dapatkan Server Key dan Client Key dari Dashboard
3. Update file `.env.local` dengan credentials Midtrans
4. Set `MIDTRANS_IS_PRODUCTION=false` untuk sandbox/testing

### 8. Jalankan Development Server

```bash
npm run dev
# atau
yarn dev
# atau
pnpm dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

## 📱 Cara Penggunaan

### Login
1. Buka aplikasi di browser
2. Gunakan credentials:
   - Email: `admin@posapp.com`
   - Password: `admin123`

### Dashboard
- Lihat statistik penjualan
- Monitor transaksi terbaru
- Analisis performa

### Manajemen Kategori
1. Klik menu **Kategori**
2. Klik **Tambah Kategori**
3. Isi nama dan deskripsi
4. Simpan

### Manajemen Produk
1. Klik menu **Produk**
2. Klik **Tambah Produk**
3. Isi informasi produk:
   - Nama
   - Kategori
   - Harga
   - Stok
   - Deskripsi
   - Status ketersediaan
4. Simpan

### Point of Sale (Kasir)
1. Klik menu **POS / Kasir**
2. Pilih produk dari grid (klik untuk menambah ke keranjang)
3. Gunakan filter kategori atau search untuk mencari produk
4. Atur quantity di keranjang menggunakan tombol +/-
5. Isi nama customer (opsional)
6. Pilih metode pembayaran:
   - **Cash** - Langsung selesai
   - **QRIS/Digital** - Akan redirect ke Midtrans
7. Klik **Proses Pembayaran**

### Laporan
1. Klik menu **Laporan**
2. Lihat statistik:
   - Total pendapatan
   - Total transaksi
   - Transaksi selesai
   - Pending pembayaran
3. Lihat riwayat transaksi lengkap dengan filter

## 🏗️ Struktur Project

```
posapp/
├── app/                          # Next.js App Router
│   ├── (dashboard)/             # Dashboard layout group
│   │   ├── dashboard/           # Dashboard page
│   │   ├── categories/          # Categories management
│   │   ├── products/            # Products management
│   │   ├── pos/                 # Point of Sale
│   │   └── reports/             # Reports & Analytics
│   ├── api/                     # API Routes
│   │   └── midtrans/            # Midtrans integration
│   ├── login/                   # Login page
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Home page (redirect)
├── components/                   # React Components
│   ├── ui/                      # Shadcn UI components
│   └── layout/                  # Layout components
├── lib/                         # Utility libraries
│   ├── supabase/               # Supabase clients
│   ├── store/                  # Zustand stores
│   ├── hooks/                  # Custom React hooks
│   ├── types/                  # TypeScript types
│   ├── providers/              # React providers
│   ├── utils.ts                # Utility functions
│   └── midtrans.ts             # Midtrans utilities
├── supabase/                    # Supabase files
│   ├── migrations/             # Database migrations
│   └── README.md               # Supabase setup guide
├── public/                      # Static files
├── .env.local.example          # Environment variables template
├── middleware.ts               # Next.js middleware (auth)
├── package.json                # Dependencies
├── tailwind.config.ts          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
└── README.md                   # Documentation (file ini)
```

## 🔄 Fitur Realtime

Aplikasi ini menggunakan Supabase Realtime untuk update otomatis:

### Orders Realtime
```typescript
import { useRealtimeOrders } from '@/lib/hooks/use-realtime-orders'

function Component() {
  useRealtimeOrders() // Auto-refresh orders
  // ...
}
```

### Products Realtime
```typescript
import { useRealtimeProducts } from '@/lib/hooks/use-realtime-products'

function Component() {
  useRealtimeProducts() // Auto-refresh products
  // ...
}
```

## 💳 Integrasi Payment Gateway

### Midtrans Setup
1. Gunakan Sandbox Mode untuk testing
2. Server Key dan Client Key ada di Midtrans Dashboard
3. Webhook URL: `https://your-domain.com/api/midtrans/notification`

### Testing Pembayaran
Di Sandbox Mode, gunakan test credentials:
- **Credit Card**: `4811 1111 1111 1114`
- **CVV**: `123`
- **Exp Date**: `01/25`
- **OTP**: `112233`

## 🚀 Deployment ke Vercel

### 1. Push ke GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo>
git push -u origin main
```

### 2. Deploy di Vercel
1. Buka [vercel.com](https://vercel.com)
2. Import repository GitHub
3. Set Environment Variables di Vercel Dashboard
4. Deploy!

### 3. Setup Midtrans Webhook
Setelah deploy, update Midtrans webhook URL:
- Development: `http://localhost:3000/api/midtrans/notification`
- Production: `https://your-domain.vercel.app/api/midtrans/notification`

## 🔒 Security

Aplikasi ini menggunakan beberapa layer security:

1. **Supabase Row Level Security (RLS)** - Database level security
2. **Next.js Middleware** - Route protection
3. **Environment Variables** - Sensitive data protection
4. **Server-side Auth** - Secure authentication
5. **API Route Handlers** - Secure API endpoints

## 🎨 Customization

### Mengubah Tema
Edit file `app/globals.css` untuk mengubah color scheme:

```css
:root {
  --primary: 221.2 83.2% 53.3%;
  --secondary: 210 40% 96.1%;
  /* ... */
}
```

### Menambah Komponen UI
Gunakan Shadcn CLI untuk menambah komponen:

```bash
npx shadcn-ui@latest add [component-name]
```

## 📊 Database Schema

### Tables
- **categories** - Kategori produk
- **products** - Produk/menu dengan relasi ke categories
- **orders** - Header transaksi
- **order_items** - Detail item transaksi

Lihat detail di `supabase/migrations/001_initial_schema.sql`

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Dibuat dengan ❤️ menggunakan teknologi modern untuk membantu UMKM Indonesia

## 📞 Support

Jika ada pertanyaan atau butuh bantuan:
- Buat issue di repository
- Email: support@posapp.com (ganti dengan email Anda)

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/)
- [Supabase](https://supabase.com/)
- [Shadcn UI](https://ui.shadcn.com/)
- [Midtrans](https://midtrans.com/)
- [Vercel](https://vercel.com/)

---

**Happy Coding! 🚀**

