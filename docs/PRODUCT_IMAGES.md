# 🖼️ Panduan Upload Gambar Produk

## 📋 Fitur

✅ Upload gambar produk ke Supabase Storage  
✅ Preview gambar sebelum upload  
✅ Edit dan ganti gambar  
✅ Validasi ukuran file (max 2MB)  
✅ Support format: JPG, PNG, WEBP, GIF  
✅ Public URL untuk akses cepat  
✅ Thumbnail di daftar produk  

---

## 🚀 Setup Storage Bucket

### 1️⃣ Jalankan SQL Script

Buka **Supabase Dashboard → SQL Editor** dan jalankan:

```sql
-- File: supabase/setup-storage.sql

-- Create storage bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('product-images', 'product-images', true)
ON CONFLICT (id) DO NOTHING;

-- Policy untuk public access (READ)
CREATE POLICY "Public Access untuk Product Images"
ON storage.objects FOR SELECT
USING (bucket_id = 'product-images');

-- Policy untuk authenticated users (INSERT)
CREATE POLICY "Authenticated users dapat upload product images"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'product-images' 
  AND auth.role() = 'authenticated'
);

-- Policy untuk UPDATE
CREATE POLICY "Authenticated users dapat update product images"
ON storage.objects FOR UPDATE
USING (bucket_id = 'product-images' AND auth.role() = 'authenticated');

-- Policy untuk DELETE
CREATE POLICY "Authenticated users dapat delete product images"
ON storage.objects FOR DELETE
USING (bucket_id = 'product-images' AND auth.role() = 'authenticated');
```

### 2️⃣ Verifikasi Bucket

1. Buka **Supabase Dashboard → Storage**
2. Pastikan bucket `product-images` sudah ada
3. Pastikan status = **Public**

---

## 🎨 Cara Menggunakan

### Upload Gambar Baru

1. Masuk ke **Dashboard → Produk**
2. Klik **"Tambah Produk"**
3. Klik tombol **"Upload Gambar"**
4. Pilih gambar dari komputer Anda (max 2MB)
5. Preview gambar akan muncul
6. Isi data produk lainnya
7. Klik **"Simpan"**

### Edit/Ganti Gambar

1. Klik tombol **Edit** pada produk
2. Klik **"Ganti Gambar"**
3. Pilih gambar baru
4. Klik **"Simpan"**

### Hapus Gambar

1. Klik tombol **Edit** pada produk
2. Klik tombol **X** di preview gambar
3. Klik **"Simpan"**

---

## 📐 Spesifikasi Gambar

| Item | Value |
|------|-------|
| **Format** | JPG, PNG, WEBP, GIF |
| **Max Size** | 2MB |
| **Recommended Size** | 800x800px |
| **Aspect Ratio** | Square (1:1) untuk tampilan optimal |

---

## 🔧 Technical Details

### Upload Flow

```
1. User selects file
   ↓
2. Validate file size (< 2MB)
   ↓
3. Generate preview (FileReader)
   ↓
4. User clicks Save
   ↓
5. Upload to Supabase Storage
   ↓
6. Get public URL
   ↓
7. Save URL to database (products.image_url)
   ↓
8. Display in UI
```

### File Naming

```typescript
const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`
// Example: a3d9f1b2c4-1634567890123.jpg
```

### Storage Path

```
storage/
  └── product-images/
      └── products/
          ├── a3d9f1b2c4-1634567890123.jpg
          ├── x7e8k3n5p9-1634567891234.png
          └── ...
```

---

## 🐛 Troubleshooting

### ❌ Error: "Upload failed"

**Penyebab:**
- Bucket belum dibuat
- Policy belum di-set
- User belum authenticated

**Solusi:**
1. Jalankan `supabase/setup-storage.sql`
2. Cek Supabase Dashboard → Storage
3. Pastikan user sudah login

---

### ❌ Error: "File terlalu besar"

**Penyebab:**
- File > 2MB

**Solusi:**
- Compress gambar terlebih dahulu
- Gunakan tools seperti [TinyPNG](https://tinypng.com)
- Resize ke 800x800px

---

### ❌ Error: "Image not showing"

**Penyebab:**
- Bucket tidak public
- URL tidak valid
- Next.js image domain not configured

**Solusi:**
1. Pastikan bucket public
2. Cek `next.config.js`:
   ```js
   images: {
     remotePatterns: [
       {
         protocol: 'https',
         hostname: '**.supabase.co',
       },
     ],
   }
   ```

---

## 🎯 Best Practices

### 1. **Optimize Images**
   - Compress sebelum upload
   - Gunakan WebP untuk file size lebih kecil
   - Ideal: 800x800px, < 500KB

### 2. **Delete Old Images**
   - Saat mengganti gambar, hapus gambar lama dari storage
   - Hemat storage space
   - Implementasi: tambahkan logic di mutation

### 3. **Error Handling**
   - Tampilkan error jelas ke user
   - Log error untuk debugging
   - Fallback ke default image jika gagal

### 4. **Performance**
   - Gunakan Next.js Image component
   - Lazy loading otomatis
   - Optimized untuk web

---

## 🔐 Security

### Storage Policies

✅ **Public READ** - Semua orang bisa lihat gambar  
✅ **Authenticated INSERT** - Hanya user login bisa upload  
✅ **Authenticated UPDATE** - Hanya user login bisa edit  
✅ **Authenticated DELETE** - Hanya user login bisa hapus  

### File Validation

```typescript
// Client-side validation
if (file.size > 2 * 1024 * 1024) {
  toast.error('File terlalu besar')
  return
}

// Server-side validation (RLS policies)
// Handled by Supabase Storage policies
```

---

## 📝 Code Examples

### Upload Image Function

```typescript
const uploadImage = async (file: File): Promise<string | null> => {
  try {
    const fileExt = file.name.split('.').pop()
    const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`
    const filePath = `products/${fileName}`

    const { data, error } = await supabase.storage
      .from('product-images')
      .upload(filePath, file)

    if (error) throw error

    const { data: { publicUrl } } = supabase.storage
      .from('product-images')
      .getPublicUrl(filePath)

    return publicUrl
  } catch (error) {
    console.error('Error uploading image:', error)
    return null
  }
}
```

### Display Image in Table

```tsx
<div className="relative w-12 h-12 rounded-md overflow-hidden bg-gray-100">
  {product.image_url ? (
    <Image
      src={product.image_url}
      alt={product.name}
      fill
      className="object-cover"
    />
  ) : (
    <div className="w-full h-full flex items-center justify-center text-gray-400">
      <Upload className="h-5 w-5" />
    </div>
  )}
</div>
```

---

## 🚀 Future Enhancements

- [ ] Multiple images per product
- [ ] Image cropping tool
- [ ] Drag & drop upload
- [ ] Image gallery view
- [ ] Auto-compress on upload
- [ ] CDN integration
- [ ] Delete old images automatically

---

**Happy uploading! 📸**

