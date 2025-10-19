# Contributing to POS App

Terima kasih atas minat Anda untuk berkontribusi pada POS App! 🎉

## 📋 Cara Berkontribusi

### 1. Fork Repository
Fork repository ini ke akun GitHub Anda.

### 2. Clone Repository
```bash
git clone https://github.com/YOUR_USERNAME/posapp.git
cd posapp
```

### 3. Buat Branch Baru
```bash
git checkout -b feature/nama-fitur-anda
# atau
git checkout -b fix/nama-bug-yang-diperbaiki
```

### 4. Install Dependencies
```bash
npm install
```

### 5. Buat Perubahan
- Tulis kode yang clean dan mudah dibaca
- Ikuti konvensi penamaan yang sudah ada
- Tambahkan komentar jika diperlukan
- Test perubahan Anda

### 6. Commit Perubahan
```bash
git add .
git commit -m "feat: menambahkan fitur X"
# atau
git commit -m "fix: memperbaiki bug Y"
```

#### Commit Message Convention
- `feat:` untuk fitur baru
- `fix:` untuk bug fix
- `docs:` untuk perubahan dokumentasi
- `style:` untuk formatting, missing semi colons, etc
- `refactor:` untuk refactoring code
- `test:` untuk menambah testing
- `chore:` untuk maintenance tasks

### 7. Push ke GitHub
```bash
git push origin feature/nama-fitur-anda
```

### 8. Buat Pull Request
- Buka repository Anda di GitHub
- Klik "New Pull Request"
- Pilih branch Anda
- Isi deskripsi lengkap tentang perubahan Anda
- Submit Pull Request

## 🎯 Areas untuk Berkontribusi

### Features
- [ ] Multi-language support (i18n)
- [ ] Dark mode
- [ ] Export laporan ke PDF/Excel
- [ ] Print receipt
- [ ] Barcode scanner integration
- [ ] Inventory management
- [ ] Employee management
- [ ] Loyalty program
- [ ] Table management (untuk restoran)
- [ ] Kitchen display system

### Improvements
- [ ] Better error handling
- [ ] Loading states improvement
- [ ] Accessibility (a11y)
- [ ] Performance optimization
- [ ] Mobile responsive improvements
- [ ] PWA support
- [ ] Offline mode

### Documentation
- [ ] Video tutorials
- [ ] API documentation
- [ ] Code comments
- [ ] Architecture diagrams
- [ ] Deployment guides

### Testing
- [ ] Unit tests
- [ ] Integration tests
- [ ] E2E tests
- [ ] Performance tests

## 📝 Coding Standards

### TypeScript
- Gunakan TypeScript untuk type safety
- Define types dengan jelas
- Avoid `any` type jika memungkinkan

### React
- Gunakan functional components
- Gunakan hooks dengan benar
- Keep components small dan focused
- Extract reusable logic ke custom hooks

### Styling
- Gunakan Tailwind CSS utility classes
- Ikuti design system yang ada
- Responsive first approach

### File Naming
- Components: `PascalCase.tsx`
- Utilities: `camelCase.ts`
- Hooks: `use-kebab-case.ts`
- Types: `kebab-case.types.ts`

## 🐛 Melaporkan Bug

Jika menemukan bug, buat issue dengan informasi:
1. Deskripsi bug
2. Steps to reproduce
3. Expected behavior
4. Actual behavior
5. Screenshots (jika ada)
6. Environment (OS, browser, dll)

## 💡 Mengusulkan Fitur

Untuk mengusulkan fitur baru:
1. Cek dulu apakah fitur sudah ada di issues
2. Buat issue baru dengan tag "feature request"
3. Jelaskan use case dan benefit
4. Tunggu feedback dari maintainer

## ✅ Pull Request Checklist

Sebelum submit PR, pastikan:
- [ ] Code berjalan tanpa error
- [ ] Tidak ada TypeScript errors
- [ ] Code sudah di-format dengan baik
- [ ] Sudah di-test secara manual
- [ ] Dokumentasi sudah di-update (jika perlu)
- [ ] Commit messages mengikuti convention

## 🔍 Review Process

1. Maintainer akan review PR Anda
2. Mungkin ada request untuk perubahan
3. Lakukan perubahan yang diminta
4. Setelah approved, PR akan di-merge

## 📞 Pertanyaan?

Jika ada pertanyaan, Anda bisa:
- Buat issue di GitHub
- Diskusi di GitHub Discussions
- Hubungi maintainer

## 🙏 Terima Kasih

Terima kasih atas kontribusi Anda! Setiap kontribusi, sekecil apapun, sangat berarti untuk project ini.

---

Happy Contributing! 🚀

