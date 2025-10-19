-- ============================================
-- SETUP STORAGE BUCKET UNTUK GAMBAR PRODUK
-- ============================================
-- Jalankan SQL ini di Supabase SQL Editor

-- 1. Create storage bucket untuk product images
INSERT INTO storage.buckets (id, name, public)
VALUES ('product-images', 'product-images', true)
ON CONFLICT (id) DO NOTHING;

-- 2. Set policy untuk public access (READ)
CREATE POLICY "Public Access untuk Product Images"
ON storage.objects FOR SELECT
USING (bucket_id = 'product-images');

-- 3. Set policy untuk authenticated users (INSERT)
CREATE POLICY "Authenticated users dapat upload product images"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'product-images' 
  AND auth.role() = 'authenticated'
);

-- 4. Set policy untuk authenticated users (UPDATE)
CREATE POLICY "Authenticated users dapat update product images"
ON storage.objects FOR UPDATE
USING (bucket_id = 'product-images' AND auth.role() = 'authenticated');

-- 5. Set policy untuk authenticated users (DELETE)
CREATE POLICY "Authenticated users dapat delete product images"
ON storage.objects FOR DELETE
USING (bucket_id = 'product-images' AND auth.role() = 'authenticated');

