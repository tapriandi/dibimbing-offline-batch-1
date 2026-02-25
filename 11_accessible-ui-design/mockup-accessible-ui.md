# Mockup Accessible UI Design
Batch 1 | Bootcamp Full Stack Web Developer

Referensi visual untuk praktik di Figma.
Gunakan mockup ini sebagai panduan saat membuat komponen.

---

## 1. FORM LOGIN — Before vs After

### ❌ TIDAK ACCESSIBLE

```
┌────────────────────────────────────────────┐
│                                            │
│   ┌────────────────────────────────────┐   │
│   │  email or username...              │   │
│   └────────────────────────────────────┘   │
│                                            │
│   ┌────────────────────────────────────┐   │
│   │  password...                       │   │
│   └────────────────────────────────────┘   │
│                                            │
│         ┌──────────────────┐               │
│         │      login       │               │
│         └──────────────────┘               │
│                                            │
└────────────────────────────────────────────┘

Masalah:
  ✗ Tidak ada <label>, hanya placeholder
  ✗ Placeholder hilang saat user mengetik
  ✗ Tombol "login" tidak deskriptif
  ✗ Tidak ada indikasi required field
  ✗ Tombol height ≈ 32px (terlalu kecil)
  ✗ Kontras placeholder abu sangat rendah
```

---

### ✅ ACCESSIBLE

```
┌────────────────────────────────────────────┐
│                                            │
│   Masuk ke Akun                            │  ← H1, font 24px bold
│                                            │
│   Email *                                  │  ← Label eksplisit
│   ┌────────────────────────────────────┐   │
│   │ andi@mail.com                      │   │  ← 48px height, border jelas
│   └────────────────────────────────────┘   │
│   ⓘ Contoh: nama@domain.com               │  ← Helper text (opsional)
│                                            │
│   Password *                               │  ← Label eksplisit
│   ┌──────────────────────────────┬─────┐   │
│   │ ••••••••••                   │ 👁  │   │  ← Toggle visibility
│   └──────────────────────────────┴─────┘   │
│   ✗ Password minimal 8 karakter            │  ← Error inline, warna + ikon
│                                            │
│   ┌──────────────────────────────────────┐ │
│   │         Masuk ke Akun               │ │  ← 48px height, label jelas
│   └──────────────────────────────────────┘ │
│                                            │
│   Lupa password? · Belum punya akun?       │  ← Link teks, bukan warna saja
│                                            │
└────────────────────────────────────────────┘

Kontras:
  Label teks:    #1F2937 di #FFFFFF  → 16.1:1  ✓
  Placeholder:   #6B7280 di #FFFFFF  → 4.6:1   ✓  (min 4.5:1)
  Tombol:        #FFFFFF  di #2563EB → 8.6:1   ✓
  Error text:    #DC2626  di #FFFFFF → 5.7:1   ✓
  Border input:  #D1D5DB  di #FFFFFF → 1.6:1   (UI component, min 3:1) ✗
  Border focus:  #2563EB  di #FFFFFF → 8.6:1   ✓ (gunakan ini saat focused!)
```

---

## 2. NOTIFIKASI / ALERT — Before vs After

### ❌ TIDAK ACCESSIBLE

```
┌──────────────────────────────────┐
│  ●  Data tersimpan               │  ← Warna hijau SAJA
└──────────────────────────────────┘

┌──────────────────────────────────┐
│  ●  Terjadi kesalahan            │  ← Warna merah SAJA
└──────────────────────────────────┘

Masalah: Pengguna buta warna tidak bisa bedakan!
```

### ✅ ACCESSIBLE

```
┌────────────────────────────────────────────┐
│ ✓  Data berhasil disimpan                  │  ← Ikon + Warna + Teks
│    Perubahan profil kamu sudah aktif.  [×] │
└────────────────────────────────────────────┘
  bg: #ECFDF5  border-left: 4px #10B981
  Teks: #065F46 di #ECFDF5 → 7.2:1 ✓

┌────────────────────────────────────────────┐
│ ✗  Terjadi kesalahan                       │  ← Ikon + Warna + Teks
│    Email sudah terdaftar. Coba login?  [×] │  ← Actionable!
└────────────────────────────────────────────┘
  bg: #FEF2F2  border-left: 4px #EF4444
  Teks: #991B1B di #FEF2F2 → 7.1:1 ✓

┌────────────────────────────────────────────┐
│ ⚠  Perhatian                               │  ← Ikon + Warna + Teks
│    Sesi kamu habis dalam 5 menit.      [×] │
└────────────────────────────────────────────┘
  bg: #FFFBEB  border-left: 4px #F59E0B
  Teks: #78350F di #FFFBEB → 8.9:1 ✓

┌────────────────────────────────────────────┐
│ ℹ  Informasi                               │
│    Fitur ini dalam mode beta.          [×] │
└────────────────────────────────────────────┘
  bg: #EFF6FF  border-left: 4px #3B82F6
  Teks: #1E3A8A di #EFF6FF → 9.3:1 ✓
```

---

## 3. NAVIGASI — Before vs After

### ❌ TIDAK ACCESSIBLE

```
┌────────────────────────────────────────────┐
│ LOGO   Home  Produk  Tentang  Kontak  [≡] │
└────────────────────────────────────────────┘

Masalah:
  ✗ Active state hanya dengan warna
  ✗ Tombol hamburger tidak ada aria-label
  ✗ Tidak ada skip navigation link
  ✗ Semua item nav ukuran sama, tidak ada hierarki
```

### ✅ ACCESSIBLE

```
[Skip ke konten utama]  ← Tersembunyi, muncul saat Tab pertama

┌────────────────────────────────────────────┐
│ 🔷 Dibimbing    Home  Produk  Blog  [🔍]  │
│                  ▔▔▔▔                      │  ← Underline untuk active
└────────────────────────────────────────────┘

Active state: Underline bold + warna berbeda (BUKAN warna saja!)
Hover state: Background highlight + warna

Mobile (Hamburger terbuka):
┌────────────────────────────────────────────┐
│ 🔷 Dibimbing                    [✕ Tutup] │  ← aria-label="Tutup menu"
├────────────────────────────────────────────┤
│                                            │
│   🏠 Home                      →          │  ← Ikon + teks
│   ───────────────────────────────         │
│   📦 Produk                    →          │  ← 48px tap target
│   ───────────────────────────────         │
│   📝 Blog                      →          │
│   ───────────────────────────────         │
│   📞 Kontak                    →          │
│                                            │
└────────────────────────────────────────────┘
aria-expanded="true" pada tombol hamburger saat terbuka
role="navigation" + aria-label="Menu utama" pada <nav>
```

---

## 4. CARD PRODUK — Fully Accessible

```
┌──────────────────────────────────────────────────┐
│                                                  │
│  ┌────────────────────────────────────────────┐  │
│  │                                            │  │
│  │            [Gambar Produk]                 │  │  alt="Laptop Pro 15 inch,
│  │                                            │  │       warna Space Gray"
│  │                         ┌──────────┐       │  │
│  │                         │ -17%     │       │  │  ← Badge: warna + teks
│  └─────────────────────────┴──────────┘───────┘  │
│                                                  │
│  Electronics                                     │  ← Category label
│                                                  │
│  Laptop Pro 15 inch                              │  ← H3, 18px bold
│                                                  │
│  ⭐⭐⭐⭐⭐  4.8 dari 5                          │  ← Stars + angka + kata
│  128 ulasan                                      │  ← Jumlah ulasan terpisah
│                                                  │
│  Rp15.000.000                                    │  ← Harga utama, bold besar
│  ~~Rp18.000.000~~ Hemat Rp3.000.000              │  ← Coret + teks "Hemat"
│                                                  │
│  ✓ Tersedia · Stok: 15 unit                      │  ← Ikon ✓ + teks (bukan warna!)
│                                                  │
│  ┌────────────────────────────────────────────┐  │
│  │  🛒  Tambah ke Keranjang                   │  │  ← 48px, deskriptif
│  └────────────────────────────────────────────┘  │
│                                                  │
│  ♡ Simpan ke Wishlist                            │  ← Ikon + teks
│                                                  │
└──────────────────────────────────────────────────┘

Spec:
  Card bg:      #FFFFFF
  Border:       1px #E5E7EB (radius 12px)
  Category:     12px #6B7280 di #FFFFFF → 4.6:1 ✓
  Product name: 18px bold #111827       → 18.1:1 ✓
  Price main:   20px bold #111827       → 18.1:1 ✓
  Price coret:  14px #9CA3AF (decorative, bukan info utama)
  Stok text:    14px #065F46 di #ECFDF5 → 7.2:1 ✓
  Button bg:    #2563EB, teks #FFFFFF   → 8.6:1 ✓
  Button H:     48px minimum
```

---

## 5. FORM INPUT STATES — Complete States

```
NORMAL:
  ┌────────────────────────────────────────────┐
  │  Email                                     │
  │  ┌──────────────────────────────────────┐  │
  │  │                                      │  │  border: #D1D5DB
  │  └──────────────────────────────────────┘  │  bg: #FFFFFF
  └────────────────────────────────────────────┘

FOCUS (saat diklik / Tab):
  ┌────────────────────────────────────────────┐
  │  Email                                     │
  │  ┌══════════════════════════════════════┐  │
  │  ║                                      ║  │  border: 2px #2563EB
  │  └══════════════════════════════════════┘  │  ring: 3px #BFDBFE (offset)
  └────────────────────────────────────────────┘
  Kontras ring: #2563EB di #FFFFFF → 8.6:1 ✓

FILLED (sudah diisi):
  ┌────────────────────────────────────────────┐
  │  Email                                     │
  │  ┌──────────────────────────────────────┐  │
  │  │ andi@mail.com                        │  │  teks: #111827
  │  └──────────────────────────────────────┘  │
  └────────────────────────────────────────────┘

SUCCESS (validasi lolos):
  ┌────────────────────────────────────────────┐
  │  Email                          ✓          │  ← Ikon di kanan
  │  ┌──────────────────────────────────────┐  │
  │  │ andi@mail.com                        │  │  border: #10B981
  │  └──────────────────────────────────────┘  │
  │  ✓ Email tersedia                          │  ← Ikon + teks hijau
  └────────────────────────────────────────────┘

ERROR (validasi gagal):
  ┌────────────────────────────────────────────┐
  │  Email                          ✗          │  ← Ikon di kanan
  │  ┌──────────────────────────────────────┐  │
  │  │ andi@                                │  │  border: #EF4444
  │  └──────────────────────────────────────┘  │
  │  ✗ Format email tidak valid.               │  ← Ikon + teks merah
  │    Contoh: nama@domain.com                 │  ← Petunjuk perbaikan
  └────────────────────────────────────────────┘
  Error teks: #DC2626 di #FFFFFF → 5.7:1 ✓

DISABLED:
  ┌────────────────────────────────────────────┐
  │  Email                                     │  ← Label tetap visible
  │  ┌──────────────────────────────────────┐  │
  │  │ (tidak bisa diubah)                  │  │  bg: #F3F4F6, opacity jangan
  │  └──────────────────────────────────────┘  │  dikurangi terlalu banyak!
  └────────────────────────────────────────────┘
  cursor: not-allowed, aria-disabled="true"
```

---

## 6. TIPOGRAFI SCALE — 8px Grid System

```
HEADING SCALE:
  H1  → 32px / 700 weight / line-height 40px  (1.25x)
  H2  → 24px / 700 weight / line-height 32px  (1.33x)
  H3  → 20px / 600 weight / line-height 28px  (1.4x)
  H4  → 18px / 600 weight / line-height 24px  (1.33x)
  H5  → 16px / 600 weight / line-height 24px  (1.5x)

BODY SCALE:
  Large  → 18px / 400 weight / line-height 28px (1.56x)
  Base   → 16px / 400 weight / line-height 24px (1.5x) ← MINIMUM body
  Small  → 14px / 400 weight / line-height 20px (1.43x)
  XSmall → 12px / 400 weight / line-height 16px ← hanya untuk label/badge

SPACING SCALE (8px grid):
  4px  → xs  (tight, icon gap)
  8px  → sm  (dalam komponen)
  16px → md  (antar elemen dalam section)
  24px → lg  (antar komponen)
  32px → xl  (antar section)
  48px → 2xl (padding section besar)
  64px → 3xl (antar section halaman)

TOUCH TARGET:
  Minimum: 44x44px  (WCAG 2.1)
  Ideal:   48x48px  (Material Design, iOS HIG)
  ┌──────────────────────────────────┐
  │  Tap Target = padding + content  │
  │  Tombol 32px tinggi?             │
  │  → Tambah padding vertical 8px   │
  │  → Total 48px ✓                  │
  └──────────────────────────────────┘
```

---

## 7. COLOR PALETTE — Accessible Color System

```
PRIMARY (Blue):
  50:  #EFF6FF  ← Background light
  100: #DBEAFE  ← Badge background
  500: #3B82F6  ← Ikon, border
  600: #2563EB  ← Button, link        #FFFFFF di atas → 8.6:1 ✓
  700: #1D4ED8  ← Button hover        #FFFFFF di atas → 11.1:1 ✓
  900: #1E3A8A  ← Text on light bg    #EFF6FF → 9.3:1 ✓

SUCCESS (Green):
  50:  #ECFDF5  ← Alert background
  500: #10B981  ← Ikon success
  700: #047857  ← Text on white       #FFFFFF → 6.0:1 ✓
  900: #064E3B  ← Text on light bg    #ECFDF5 → 10.3:1 ✓

ERROR (Red):
  50:  #FEF2F2  ← Alert background
  500: #EF4444  ← Ikon error
  600: #DC2626  ← Error text on white #FFFFFF → 5.7:1 ✓
  900: #7F1D1D  ← Text on light bg    #FEF2F2 → 9.4:1 ✓

WARNING (Amber):
  50:  #FFFBEB  ← Alert background
  500: #F59E0B  ← Ikon warning (jangan teks!)
  800: #92400E  ← Text on white       #FFFFFF → 7.3:1 ✓
  900: #78350F  ← Text on light bg    #FFFBEB → 8.9:1 ✓

NEUTRAL (Gray):
  50:  #F9FAFB  ← Page background
  100: #F3F4F6  ← Disabled input bg
  200: #E5E7EB  ← Border, divider
  500: #6B7280  ← Placeholder, secondary  #FFFFFF → 4.6:1 ✓ (AA)
  700: #374151  ← Secondary text           #FFFFFF → 10.2:1 ✓
  900: #111827  ← Primary text             #FFFFFF → 18.1:1 ✓

PERATURAN:
  ✗ JANGAN pakai Gray-500 untuk body text (4.6 = hampir gagal)
  ✓ Gunakan Gray-500 hanya untuk placeholder (dengan alt text tersedia)
  ✓ Gunakan Gray-700+ untuk teks yang dibaca user
```

---

## 8. CHECKLIST SEBELUM DESIGN HANDOFF

```
WARNA & KONTRAS
□ Semua teks body: kontras ≥ 4.5:1
□ Large text (18px+ / 14px bold): kontras ≥ 3:1
□ Komponen UI (border, ikon): kontras ≥ 3:1
□ Informasi TIDAK hanya disampikan dengan warna saja
□ Semua state (error, success, warning) punya ikon + teks

TIPOGRAFI
□ Minimum body text: 16px
□ Line height body: 1.5x minimum
□ Tidak ada teks < 12px kecuali dekorasi
□ Hierarki heading H1 → H2 → H3 (tidak skip)

KOMPONEN INTERAKTIF
□ Semua tombol/link: touch target ≥ 44x44px
□ Focus indicator terlihat jelas (outline ≥ 3px, kontras tinggi)
□ Semua state terdefinisi: normal, hover, focus, active, disabled
□ Form field punya label eksplisit (bukan hanya placeholder)
□ Error state punya pesan yang actionable

KONTEN
□ Gambar informatif punya alt text deskriptif
□ Gambar dekoratif punya alt="" (kosong)
□ Tombol punya label yang deskriptif (bukan hanya "OK" / "Klik di sini")
□ Link teks bermakna sendiri (bukan "klik di sini" / "baca lebih lanjut")

LAYOUT
□ Spacing menggunakan 8px grid system
□ Konten tidak hanya horizontal (pertimbangkan mobile/landscape)
□ Tidak ada elemen yang overlap atau terlalu rapat
```

---

## Tools yang Digunakan

```
FIGMA PLUGINS:
  • Color Contrast Checker   → Cek rasio kontras otomatis
  • Accessibility Checker    → Audit accessibility komponen
  • Able – Friction free     → Simulasi color blindness
  • A11y - Focus Orderer     → Cek urutan focus keyboard
  • Contrast                 → Alternatif contrast checker

WEB TOOLS:
  • WebAIM Contrast Checker  → webaim.org/resources/contrastchecker
  • WAVE Tool                → wave.webaim.org (audit halaman web)
  • axe DevTools             → Browser extension untuk audit
  • Chrome Lighthouse        → Built-in Chrome DevTools

REFERENSI:
  • WCAG 2.1 Guidelines      → www.w3.org/WAI/WCAG21/quickref
  • Material Design A11y     → m3.material.io/foundations/accessibility
  • Apple HIG Accessibility  → developer.apple.com/design/human-interface-guidelines
```
