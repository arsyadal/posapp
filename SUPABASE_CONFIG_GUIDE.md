# 📧 Supabase Configuration Guide - Email Confirmation

## ❌ Error: "Email belum dikonfirmasi"

Ini terjadi karena Supabase mengharuskan email confirmation secara default.

## 🎯 Solusi Cepat (Development)

### Step 1: Disable Email Confirmation

1. Buka [Supabase Dashboard](https://supabase.com/dashboard)
2. Pilih project Anda
3. **Authentication** → **Providers**
4. Klik **Email**
5. Scroll ke bawah:
   - ❌ **"Confirm email"** → **OFF**
   - ✅ **"Enable Email provider"** → **ON**
6. Klik **Save**

### Step 2: Confirm User yang Sudah Ada

**Opsi A: Manual Confirm di Dashboard**
1. **Authentication** → **Users**
2. Klik pada user yang ingin di-confirm
3. Klik **"..."** (3 dots) → **"Confirm email"**
4. User sekarang bisa login

**Opsi B: Hapus dan Buat Ulang**
1. **Authentication** → **Users**
2. Klik user → Delete
3. Register ulang via aplikasi (akan auto-confirmed)

---

## 📝 Setting yang Benar untuk Development

```
Authentication → Providers → Email:
├── Enable Email provider: ON ✅
├── Confirm email: OFF ❌
├── Secure email change: ON ✅ (optional)
└── Double confirm email changes: OFF ❌
```

---

## 🔐 Setting untuk Production (Nanti)

Jika sudah production dan ingin email confirmation:

```
Authentication → Providers → Email:
├── Enable Email provider: ON ✅
├── Confirm email: ON ✅
├── Confirmation URL: https://yourdomain.com/auth/confirm
└── Email templates: Customize sesuai brand
```

---

## ✅ Testing

Setelah disable email confirmation:

1. **Register** dengan email apapun (tidak perlu real email)
   - Email: `test@example.com`
   - Password: `test123`

2. **Login** langsung tanpa confirmation
   - Tidak perlu cek inbox
   - Langsung masuk dashboard

---

## 🎯 Kesimpulan

✅ **Development**: Disable email confirmation  
✅ **Production**: Enable email confirmation + custom email template  
✅ **Testing**: Bisa pakai email palsu jika confirmation OFF  

---

**Sekarang register dan login akan work tanpa email confirmation! 🎉**

