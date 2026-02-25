# Live Coding Class — CSS Layout
Batch 1 | Bootcamp Full Stack Web Developer

---

## Agenda Kita Hari Ini

- Warm-up: Searching Basics (20 menit)
- Core: Sorting Algorithms (35 menit)
- Core: Binary Search & Combined (30 menit)
- Advanced: Real-World Systems (35 menit)
- Challenge: Mini Project (25 menit)
- Review & Wrap-up (5 menit)

---

## Warm-up: Box Model & Display

---

### SOAL 1: Box Model Debug

**Easy | 5 menit**

```html
<!-- Temukan masalah pada kode berikut dan perbaiki! -->

<style>
  /* BUG: Card harusnya lebar 300px persis, tapi overflow ke kanan -->
  .card {
    width: 300px;
    padding: 24px;
    border: 2px solid #E5E7EB;
    /* Tambahkan property yang tepat di sini -->
  }

  /* BUG: Gambar harusnya bulat sempurna -->
  .avatar {
    width: 80px;
    height: 80px;
    background: #3B82F6;
    /* Tambahkan property yang tepat di sini -->
  }

  /* BUG: .badge harusnya inline dengan teks, tapi bisa punya padding -->
  .badge {
    background: #FEF3C7;
    color: #92400E;
    padding: 4px 8px;
    /* display default adalah apa? Ubah ke apa agar inline tapi ada padding? -->
  }
</style>

<!-- Test HTML -->
<div class="card">
  <div class="avatar"></div>
  <h3>Andi Wijaya</h3>
  <span class="badge">Admin</span> punya akses penuh
</div>
```

**Yang harus diperbaiki:**
1. `.card` → harusnya total lebar 300px meski ada padding & border
2. `.avatar` → harusnya lingkaran sempurna
3. `.badge` → harusnya inline dengan teks tapi tetap ada padding

**Jawaban:**
```css
.card {
  box-sizing: border-box; /* padding + border masuk dalam 300px */
}

.avatar {
  border-radius: 50%; /* lingkaran */
}

.badge {
  display: inline-block; /* inline tapi bisa punya padding */
}
```

---

### SOAL 2: Position Playground

**Easy | 5 menit**

```html
<!-- Implementasikan layout berikut menggunakan position -->

<style>
  /* 1. Notification badge di pojok kanan atas avatar */
  .avatar-wrapper {
    /* Isi di sini agar .badge bisa absolute di dalamnya */
    width: 60px;
    height: 60px;
    background: #93C5FD;
    border-radius: 50%;
  }

  .notification-badge {
    /* Posisikan di pojok kanan atas avatar-wrapper */
    width: 18px;
    height: 18px;
    background: #EF4444;
    border-radius: 50%;
    color: white;
    font-size: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    /* Tambahkan position di sini */
  }

  /* 2. Sticky header */
  .site-header {
    background: white;
    padding: 16px 24px;
    border-bottom: 1px solid #E5E7EB;
    /* Buat header tetap di atas saat scroll */
  }

  /* 3. Tooltip yang muncul di atas elemen */
  .tooltip-wrapper {
    /* Isi di sini */
    display: inline-block;
  }

  .tooltip {
    background: #1F2937;
    color: white;
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 12px;
    white-space: nowrap;
    /* Posisikan tepat di atas .tooltip-wrapper */
  }
</style>

<div class="site-header">Navbar</div>

<div class="avatar-wrapper">
  <span class="notification-badge">3</span>
</div>

<div class="tooltip-wrapper">
  Hover saya
  <div class="tooltip">Ini tooltip!</div>
</div>
```

**Jawaban:**
```css
.avatar-wrapper {
  position: relative; /* jadi acuan .notification-badge */
}

.notification-badge {
  position: absolute;
  top: -4px;
  right: -4px;
}

.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
}

.tooltip-wrapper {
  position: relative;
}

.tooltip {
  position: absolute;
  bottom: calc(100% + 8px); /* 8px di atas elemen */
  left: 50%;
  transform: translateX(-50%); /* center horizontal */
}
```

---

### SOAL 3: Display Property Quiz

**Easy | 4 menit**

```html
<!-- Prediksi tampilan dan jelaskan mengapa -->

<style>
  .a { display: block; width: 100px; background: #BFDBFE; }
  .b { display: inline; width: 100px; background: #BBF7D0; } /* width tidak berlaku! */
  .c { display: inline-block; width: 100px; background: #FED7AA; }
  .d { display: none; }
</style>

<div class="a">Block A</div>
<span class="b">Inline B</span>
<span class="c">Inline-Block C</span>
<span class="d">None D</span>
<span class="b">Inline B2</span>
```

**Pertanyaan:**
1. Elemen mana yang ada di baris baru?
2. Elemen mana yang width: 100px-nya TIDAK berlaku?
3. Elemen mana yang tidak terlihat SAMA SEKALI?
4. Elemen B dan B2 ada di baris yang sama atau tidak?

**Jawaban:**
1. `.a` (block selalu mulai baris baru)
2. `.b` (inline tidak bisa set width/height)
3. `.d` (display: none menghilangkan dari layout)
4. B dan B2 di baris yang SAMA (inline mengalir seperti teks)

---

### SOAL 4: Specificity Battle

**Medium | 6 menit**

```html
<!-- Prediksi warna teks masing-masing elemen -->

<style>
  p { color: gray; }                          /* specificity: 1 */
  .text { color: blue; }                      /* specificity: 10 */
  #intro { color: green; }                    /* specificity: 100 */
  #intro .text { color: purple; }             /* specificity: 110 */
  p.text { color: orange; }                   /* specificity: 11 */
  #intro p.text { color: red; }              /* specificity: 111 */
</style>

<div id="intro">
  <p>Paragraf 1</p>                            <!-- warna? -->
  <p class="text">Paragraf 2</p>              <!-- warna? -->
  <div class="text">Div 3</div>               <!-- warna? -->
</div>
<p class="text">Paragraf di luar intro</p>    <!-- warna? -->
```

**Jawaban:**
1. `Paragraf 1` → green (`#intro` menang, specificity 100)
2. `Paragraf 2` → red (`#intro p.text` = 111, paling tinggi)
3. `Div 3` → purple (`#intro .text` = 110)
4. `Paragraf di luar intro` → orange (`p.text` = 11 > `.text` = 10)

---

## CORE — FLEXBOX

---

### SOAL 5: Navbar dengan Flexbox

**Medium | 7 menit**

```html
<!-- Buat navbar seperti ini:
  [Logo]                    [Home] [About] [Services] [Contact] [Login]
  ← kiri                                                         kanan →
  Semua vertikal center, tinggi 64px
-->

<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }

  .navbar {
    /* Gunakan flexbox untuk layout navbar */
    height: 64px;
    padding: 0 32px;
    background: #1F2937;
    /* Tambahkan property flexbox di sini */
  }

  .logo {
    color: white;
    font-size: 20px;
    font-weight: 700;
    text-decoration: none;
  }

  .nav-links {
    display: flex;
    list-style: none;
    /* Tambahkan gap di sini */
  }

  .nav-links a {
    color: #9CA3AF;
    text-decoration: none;
    font-size: 14px;
    transition: color 0.2s;
  }

  .nav-links a:hover {
    color: white;
  }

  .btn-login {
    background: #3B82F6;
    color: white;
    padding: 8px 16px;
    border-radius: 6px;
    font-size: 14px;
    text-decoration: none;
    font-weight: 500;
  }
</style>

<nav class="navbar">
  <a href="#" class="logo">MyApp</a>
  <ul class="nav-links">
    <li><a href="#">Home</a></li>
    <li><a href="#">About</a></li>
    <li><a href="#">Services</a></li>
    <li><a href="#">Contact</a></li>
    <li><a href="#" class="btn-login">Login</a></li>
  </ul>
</nav>
```

**Jawaban:**
```css
.navbar {
  display: flex;
  justify-content: space-between; /* logo kiri, nav kanan */
  align-items: center;            /* vertikal center */
}

.nav-links {
  gap: 32px;
}
```

---

### SOAL 6: Card Grid dengan Flex Wrap

**Medium | 8 menit**

```html
<!-- Buat card grid yang:
  - Desktop (> 900px): 3 kartu per baris
  - Tablet (600-900px): 2 kartu per baris
  - Mobile (< 600px): 1 kartu per baris
  - Setiap kartu: header biru, body putih, footer abu
  - Semua card harus sama tinggi dalam satu baris
-->

<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: system-ui; padding: 24px; background: #F3F4F6; }

  .card-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 24px;
  }

  .card {
    /* Buat responsive tanpa media query menggunakan flex */
    flex: 1 1 280px; /* tumbuh, susut, min-width 280px */
    background: white;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    /* Buat card layout vertikal agar footer bisa push ke bawah */
    display: flex;
    flex-direction: column;
  }

  .card-header {
    background: #2563EB;
    color: white;
    padding: 20px;
    font-weight: 600;
    font-size: 18px;
  }

  .card-body {
    padding: 20px;
    color: #374151;
    line-height: 1.6;
    flex: 1; /* body mengambil semua sisa ruang → footer selalu di bawah */
  }

  .card-footer {
    padding: 16px 20px;
    background: #F9FAFB;
    border-top: 1px solid #E5E7EB;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 14px;
    color: #6B7280;
  }

  .btn {
    background: #2563EB;
    color: white;
    padding: 6px 14px;
    border-radius: 6px;
    border: none;
    cursor: pointer;
    font-size: 13px;
  }
</style>

<div class="card-grid">
  <div class="card">
    <div class="card-header">HTML Basics</div>
    <div class="card-body">
      Pelajari dasar-dasar HTML untuk membangun struktur halaman web.
      Mulai dari tag dasar, semantic HTML, hingga form dan tabel.
    </div>
    <div class="card-footer">
      <span>12 Lessons</span>
      <button class="btn">Mulai</button>
    </div>
  </div>

  <div class="card">
    <div class="card-header">CSS Layout</div>
    <div class="card-body">
      Kuasai Flexbox dan CSS Grid untuk membuat layout yang responsif dan profesional.
    </div>
    <div class="card-footer">
      <span>15 Lessons</span>
      <button class="btn">Mulai</button>
    </div>
  </div>

  <div class="card">
    <div class="card-header">JavaScript</div>
    <div class="card-body">
      Dari variabel, fungsi, DOM manipulation, hingga asynchronous programming.
      Semua yang kamu butuhkan untuk menjadi developer handal.
    </div>
    <div class="card-footer">
      <span>24 Lessons</span>
      <button class="btn">Mulai</button>
    </div>
  </div>

  <div class="card">
    <div class="card-header">React</div>
    <div class="card-body">
      Belajar component-based UI development dengan React.
    </div>
    <div class="card-footer">
      <span>20 Lessons</span>
      <button class="btn">Mulai</button>
    </div>
  </div>
</div>
```

**Konsep kunci:**
- `flex: 1 1 280px` → card tumbuh, susut, dengan min-width 280px
- `flex-direction: column` + `flex: 1` pada `.card-body` → footer selalu di bawah

---

### SOAL 7: Centering Semua Cara

**Medium | 6 menit**

```html
<!-- Tampilkan 4 teknik centering berbeda -->

<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }

  /* Semua box berukuran 200x200 dengan background berbeda */
  .box {
    width: 200px;
    height: 200px;
    border: 2px dashed #9CA3AF;
    margin: 16px;
  }

  /* 1. Center dengan Flexbox */
  .flex-center {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  /* 2. Center dengan Grid */
  .grid-center {
    display: grid;
    place-items: center; /* shorthand: align-items + justify-items */
  }

  /* 3. Center horizontal block element */
  .block-center {
    text-align: center; /* untuk inline content */
  }
  .block-center .inner {
    display: inline-block;
    /* atau: margin: 0 auto; untuk block element */
  }

  /* 4. Center dengan position absolute */
  .absolute-center {
    position: relative;
  }
  .absolute-center .inner {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }

  /* Isi yang akan di-center */
  .dot {
    width: 60px;
    height: 60px;
    background: #3B82F6;
    border-radius: 50%;
  }
</style>

<div style="display: flex; flex-wrap: wrap;">
  <!-- 1 -->
  <div class="box flex-center">
    <div class="dot"></div>
    <p style="position:absolute; bottom:4px; font-size:11px;">Flexbox</p>
  </div>

  <!-- 2 -->
  <div class="box grid-center">
    <div class="dot"></div>
  </div>

  <!-- 3 -->
  <div class="box block-center" style="line-height: 200px;">
    <span class="inner">Teks Center</span>
  </div>

  <!-- 4 -->
  <div class="box absolute-center">
    <div class="dot inner"></div>
  </div>
</div>
```

**Rekomendasi penggunaan:**
```
Flexbox    → Centering di dalam container (paling fleksibel)
Grid       → place-items: center (paling singkat)
margin auto → Block element horizontal center
Absolute   → Overlay, modal, tooltip (perlu parent position:relative)
```

---

## CORE — CSS GRID

---

### SOAL 8: Classic Page Layout dengan Grid

**Medium | 8 menit**

```html
<!-- Buat layout halaman lengkap:
  ┌────────────────────────────────────┐
  │           HEADER (64px)            │
  ├──────────────┬─────────────────────┤
  │              │                     │
  │   SIDEBAR    │      CONTENT        │
  │   (240px)    │     (flex: 1)       │
  │              │                     │
  ├──────────────┴─────────────────────┤
  │            FOOTER (48px)           │
  └────────────────────────────────────┘
  Total tinggi: 100vh
-->

<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: system-ui;
  }

  .page-layout {
    display: grid;
    grid-template-columns: 240px 1fr;
    grid-template-rows: 64px 1fr 48px;
    grid-template-areas:
      "header  header"
      "sidebar content"
      "footer  footer";
    min-height: 100vh;
  }

  header {
    grid-area: header;
    background: #1F2937;
    color: white;
    display: flex;
    align-items: center;
    padding: 0 24px;
    font-weight: 700;
    font-size: 18px;
  }

  aside {
    grid-area: sidebar;
    background: #F9FAFB;
    border-right: 1px solid #E5E7EB;
    padding: 24px 16px;
  }

  aside ul {
    list-style: none;
  }

  aside ul li {
    padding: 10px 12px;
    border-radius: 6px;
    color: #374151;
    cursor: pointer;
    margin-bottom: 4px;
  }

  aside ul li:hover, aside ul li.active {
    background: #EFF6FF;
    color: #2563EB;
    font-weight: 500;
  }

  main {
    grid-area: content;
    padding: 32px;
    overflow-y: auto;
  }

  main h2 {
    font-size: 24px;
    margin-bottom: 16px;
    color: #111827;
  }

  main p {
    color: #6B7280;
    line-height: 1.7;
    margin-bottom: 16px;
  }

  footer {
    grid-area: footer;
    background: #F3F4F6;
    border-top: 1px solid #E5E7EB;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    color: #9CA3AF;
  }
</style>

<div class="page-layout">
  <header>📚 LearningApp</header>

  <aside>
    <ul>
      <li class="active">🏠 Dashboard</li>
      <li>📖 Materi</li>
      <li>✅ Exercise</li>
      <li>📊 Progress</li>
      <li>⚙️ Pengaturan</li>
    </ul>
  </aside>

  <main>
    <h2>Welcome back, Andi! 👋</h2>
    <p>Kamu sudah menyelesaikan 7 dari 10 modul. Terus semangat!</p>
    <p>Hari ini: <strong>CSS Layout dengan Flexbox & Grid</strong></p>
  </main>

  <footer>© 2026 LearningApp · Batch 1 Bootcamp</footer>
</div>
```

---

### SOAL 9: Responsive Product Grid

**Medium | 8 menit**

```html
<!-- Buat product grid yang responsive otomatis:
  - Desktop: 4 kolom
  - Tablet: 2-3 kolom
  - Mobile: 1-2 kolom
  TANPA media query manual!
-->

<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: system-ui; padding: 32px; background: #F3F4F6; }

  h1 {
    font-size: 24px;
    margin-bottom: 24px;
    color: #111827;
  }

  .product-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    /* auto-fill: isi sebanyak mungkin kolom
       minmax(220px, 1fr): minimal 220px, maksimal 1fr
       Hasil: otomatis responsive! */
    gap: 24px;
  }

  .product-card {
    background: white;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 1px 3px rgba(0,0,0,0.08);
    transition: transform 0.2s, box-shadow 0.2s;
  }

  .product-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0,0,0,0.12);
  }

  .product-image {
    width: 100%;
    aspect-ratio: 4/3; /* proporsi gambar konsisten */
    object-fit: cover;
    background: #EFF6FF; /* placeholder */
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 48px;
  }

  .product-info {
    padding: 16px;
  }

  .product-name {
    font-weight: 600;
    color: #111827;
    margin-bottom: 4px;
  }

  .product-category {
    font-size: 12px;
    color: #9CA3AF;
    margin-bottom: 12px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .product-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .product-price {
    font-size: 18px;
    font-weight: 700;
    color: #2563EB;
  }

  .btn-cart {
    background: #2563EB;
    color: white;
    border: none;
    padding: 8px 12px;
    border-radius: 6px;
    cursor: pointer;
    font-size: 13px;
  }

  .btn-cart:hover { background: #1D4ED8; }

  .badge-new {
    position: absolute;
    top: 12px;
    left: 12px;
    background: #10B981;
    color: white;
    font-size: 11px;
    font-weight: 600;
    padding: 3px 8px;
    border-radius: 999px;
  }
</style>

<h1>Produk Terbaru</h1>

<div class="product-grid">
  <div class="product-card" style="position:relative;">
    <span class="badge-new">NEW</span>
    <div class="product-image">💻</div>
    <div class="product-info">
      <div class="product-name">Laptop Gaming Pro</div>
      <div class="product-category">Elektronik</div>
      <div class="product-footer">
        <span class="product-price">Rp 18.500.000</span>
        <button class="btn-cart">+ Keranjang</button>
      </div>
    </div>
  </div>

  <div class="product-card">
    <div class="product-image">🖱️</div>
    <div class="product-info">
      <div class="product-name">Mouse Wireless</div>
      <div class="product-category">Aksesori</div>
      <div class="product-footer">
        <span class="product-price">Rp 350.000</span>
        <button class="btn-cart">+ Keranjang</button>
      </div>
    </div>
  </div>

  <div class="product-card">
    <div class="product-image">⌨️</div>
    <div class="product-info">
      <div class="product-name">Mechanical Keyboard</div>
      <div class="product-category">Aksesori</div>
      <div class="product-footer">
        <span class="product-price">Rp 850.000</span>
        <button class="btn-cart">+ Keranjang</button>
      </div>
    </div>
  </div>

  <div class="product-card" style="position:relative;">
    <span class="badge-new">NEW</span>
    <div class="product-image">🖥️</div>
    <div class="product-info">
      <div class="product-name">Monitor 4K 27"</div>
      <div class="product-category">Elektronik</div>
      <div class="product-footer">
        <span class="product-price">Rp 5.200.000</span>
        <button class="btn-cart">+ Keranjang</button>
      </div>
    </div>
  </div>

  <div class="product-card">
    <div class="product-image">🎧</div>
    <div class="product-info">
      <div class="product-name">Headset Noise Cancel</div>
      <div class="product-category">Audio</div>
      <div class="product-footer">
        <span class="product-price">Rp 1.200.000</span>
        <button class="btn-cart">+ Keranjang</button>
      </div>
    </div>
  </div>

  <div class="product-card">
    <div class="product-image">📷</div>
    <div class="product-info">
      <div class="product-name">Webcam 1080p</div>
      <div class="product-category">Aksesori</div>
      <div class="product-footer">
        <span class="product-price">Rp 680.000</span>
        <button class="btn-cart">+ Keranjang</button>
      </div>
    </div>
  </div>
</div>
```

**Konsep kunci:**
```
repeat(auto-fill, minmax(220px, 1fr)):
  - auto-fill: buat kolom sebanyak mungkin yang muat
  - minmax(220px, 1fr): setiap kolom min 220px, max 1fr
  - Hasilnya: responsive otomatis tanpa @media query!
```

---

### SOAL 10: Dashboard Layout dengan Grid Kompleks

**Hard | 10 menit**

```html
<!-- Buat dashboard dengan grid 12 kolom:
  ┌──────┬──────┬──────┬──────┐
  │ Stat │ Stat │ Stat │ Stat │  ← 4 stat cards (3 kolom masing-masing)
  ├────────────────┬───────────┤
  │                │           │
  │   Chart Utama  │  Summary  │  ← chart (8 kol) + summary (4 kol)
  │                │           │
  ├────────────────┴───────────┤
  │      Tabel Transaksi       │  ← full 12 kolom
  └────────────────────────────┘
-->

<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: system-ui; background: #F3F4F6; }

  /* ===== HEADER ===== */
  .dashboard-header {
    background: #1F2937;
    color: white;
    padding: 16px 32px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .dashboard-header h1 { font-size: 18px; }

  .user-info {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 14px;
    color: #9CA3AF;
  }

  .user-avatar {
    width: 36px;
    height: 36px;
    background: #3B82F6;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-weight: 700;
  }

  /* ===== DASHBOARD GRID ===== */
  .dashboard {
    display: grid;
    grid-template-columns: repeat(12, 1fr);
    gap: 20px;
    padding: 32px;
    max-width: 1400px;
    margin: 0 auto;
  }

  /* ===== STAT CARDS ===== */
  .stat-card {
    grid-column: span 3; /* 4 kartu per baris (4x3=12) */
    background: white;
    border-radius: 12px;
    padding: 24px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.08);
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .stat-label {
    font-size: 13px;
    color: #9CA3AF;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .stat-value {
    font-size: 28px;
    font-weight: 700;
    color: #111827;
  }

  .stat-change {
    font-size: 13px;
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .stat-change.up   { color: #10B981; }
  .stat-change.down { color: #EF4444; }

  .stat-icon {
    width: 44px;
    height: 44px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    margin-bottom: 4px;
  }

  /* ===== CHART AREA ===== */
  .chart-main {
    grid-column: span 8; /* 2/3 lebar */
    background: white;
    border-radius: 12px;
    padding: 24px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.08);
  }

  .chart-main h3,
  .chart-summary h3,
  .table-section h3 {
    font-size: 16px;
    font-weight: 600;
    color: #111827;
    margin-bottom: 20px;
  }

  /* Simulasi chart dengan CSS */
  .bar-chart {
    display: flex;
    align-items: flex-end;
    gap: 12px;
    height: 180px;
    padding-bottom: 8px;
    border-bottom: 1px solid #E5E7EB;
    margin-bottom: 8px;
  }

  .bar-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    height: 100%;
    justify-content: flex-end;
  }

  .bar {
    width: 100%;
    border-radius: 4px 4px 0 0;
    background: #3B82F6;
    transition: background 0.2s;
  }
  .bar:hover { background: #1D4ED8; }
  .bar-item span { font-size: 11px; color: #9CA3AF; }

  /* ===== SUMMARY ===== */
  .chart-summary {
    grid-column: span 4; /* 1/3 lebar */
    background: white;
    border-radius: 12px;
    padding: 24px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.08);
  }

  .summary-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 0;
    border-bottom: 1px solid #F3F4F6;
  }

  .summary-item:last-child { border-bottom: none; }

  .summary-item .label { color: #6B7280; font-size: 14px; }
  .summary-item .value { font-weight: 600; color: #111827; }

  .progress-bar {
    width: 100%;
    height: 6px;
    background: #F3F4F6;
    border-radius: 999px;
    margin-top: 4px;
  }

  .progress-fill {
    height: 100%;
    border-radius: 999px;
    background: #3B82F6;
  }

  /* ===== TABLE ===== */
  .table-section {
    grid-column: span 12; /* full width */
    background: white;
    border-radius: 12px;
    padding: 24px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.08);
  }

  .table-section table {
    width: 100%;
    border-collapse: collapse;
  }

  .table-section th {
    text-align: left;
    padding: 12px 16px;
    background: #F9FAFB;
    font-size: 13px;
    font-weight: 600;
    color: #6B7280;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    border-bottom: 1px solid #E5E7EB;
  }

  .table-section td {
    padding: 14px 16px;
    font-size: 14px;
    color: #374151;
    border-bottom: 1px solid #F3F4F6;
  }

  .table-section tr:last-child td { border-bottom: none; }
  .table-section tr:hover td { background: #F9FAFB; }

  .status-badge {
    display: inline-block;
    padding: 2px 10px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 500;
  }
  .status-success { background: #D1FAE5; color: #065F46; }
  .status-pending { background: #FEF3C7; color: #92400E; }
  .status-failed  { background: #FEE2E2; color: #991B1B; }
</style>

<!-- HEADER -->
<div class="dashboard-header">
  <h1>📊 Dashboard Admin</h1>
  <div class="user-info">
    <span>Selamat datang, Andi</span>
    <div class="user-avatar">A</div>
  </div>
</div>

<!-- DASHBOARD GRID -->
<div class="dashboard">

  <!-- STAT CARDS -->
  <div class="stat-card">
    <div class="stat-icon" style="background:#EFF6FF;">💰</div>
    <div class="stat-label">Total Pendapatan</div>
    <div class="stat-value">Rp 48,5M</div>
    <div class="stat-change up">↑ 12% dari bulan lalu</div>
  </div>

  <div class="stat-card">
    <div class="stat-icon" style="background:#F0FDF4;">📦</div>
    <div class="stat-label">Total Order</div>
    <div class="stat-value">3.842</div>
    <div class="stat-change up">↑ 8% dari bulan lalu</div>
  </div>

  <div class="stat-card">
    <div class="stat-icon" style="background:#FFF7ED;">👥</div>
    <div class="stat-label">Pelanggan Baru</div>
    <div class="stat-value">1.247</div>
    <div class="stat-change down">↓ 3% dari bulan lalu</div>
  </div>

  <div class="stat-card">
    <div class="stat-icon" style="background:#FFF1F2;">⭐</div>
    <div class="stat-label">Rating Rata-rata</div>
    <div class="stat-value">4.8</div>
    <div class="stat-change up">↑ 0.2 dari bulan lalu</div>
  </div>

  <!-- CHART UTAMA -->
  <div class="chart-main">
    <h3>Penjualan 6 Bulan Terakhir</h3>
    <div class="bar-chart">
      <div class="bar-item">
        <div class="bar" style="height: 60%;"></div>
        <span>Agu</span>
      </div>
      <div class="bar-item">
        <div class="bar" style="height: 45%;"></div>
        <span>Sep</span>
      </div>
      <div class="bar-item">
        <div class="bar" style="height: 75%;"></div>
        <span>Okt</span>
      </div>
      <div class="bar-item">
        <div class="bar" style="height: 55%;"></div>
        <span>Nov</span>
      </div>
      <div class="bar-item">
        <div class="bar" style="height: 90%; background: #10B981;"></div>
        <span>Des</span>
      </div>
      <div class="bar-item">
        <div class="bar" style="height: 70%;"></div>
        <span>Jan</span>
      </div>
    </div>
    <div style="font-size:12px; color:#9CA3AF; margin-top:8px;">
      * Data dalam juta Rupiah
    </div>
  </div>

  <!-- SUMMARY -->
  <div class="chart-summary">
    <h3>Target Bulan Ini</h3>

    <div class="summary-item">
      <div>
        <div class="label">Pendapatan</div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: 78%;"></div>
        </div>
      </div>
      <div class="value">78%</div>
    </div>

    <div class="summary-item">
      <div>
        <div class="label">Order</div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: 65%; background: #8B5CF6;"></div>
        </div>
      </div>
      <div class="value">65%</div>
    </div>

    <div class="summary-item">
      <div>
        <div class="label">Pelanggan Baru</div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: 90%; background: #10B981;"></div>
        </div>
      </div>
      <div class="value">90%</div>
    </div>

    <div class="summary-item">
      <div>
        <div class="label">Rating</div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: 96%; background: #F59E0B;"></div>
        </div>
      </div>
      <div class="value">96%</div>
    </div>
  </div>

  <!-- TABEL TRANSAKSI -->
  <div class="table-section">
    <h3>Transaksi Terbaru</h3>
    <table>
      <thead>
        <tr>
          <th>ID Order</th>
          <th>Pelanggan</th>
          <th>Produk</th>
          <th>Total</th>
          <th>Tanggal</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>#ORD-0089</td>
          <td>Budi Santoso</td>
          <td>Laptop Gaming Pro</td>
          <td>Rp 18.500.000</td>
          <td>22 Feb 2026</td>
          <td><span class="status-badge status-success">Selesai</span></td>
        </tr>
        <tr>
          <td>#ORD-0088</td>
          <td>Citra Dewi</td>
          <td>Monitor 4K + Mouse</td>
          <td>Rp 5.550.000</td>
          <td>22 Feb 2026</td>
          <td><span class="status-badge status-pending">Diproses</span></td>
        </tr>
        <tr>
          <td>#ORD-0087</td>
          <td>Deni Ramadan</td>
          <td>Mechanical Keyboard</td>
          <td>Rp 850.000</td>
          <td>21 Feb 2026</td>
          <td><span class="status-badge status-success">Selesai</span></td>
        </tr>
        <tr>
          <td>#ORD-0086</td>
          <td>Eka Putri</td>
          <td>Headset Noise Cancel</td>
          <td>Rp 1.200.000</td>
          <td>21 Feb 2026</td>
          <td><span class="status-badge status-failed">Gagal</span></td>
        </tr>
        <tr>
          <td>#ORD-0085</td>
          <td>Fajar Nugroho</td>
          <td>Webcam 1080p</td>
          <td>Rp 680.000</td>
          <td>20 Feb 2026</td>
          <td><span class="status-badge status-success">Selesai</span></td>
        </tr>
      </tbody>
    </table>
  </div>

</div>
```

**Konsep kunci grid pada dashboard ini:**
```
.stat-card   { grid-column: span 3; }  → 4 stat per baris (4×3=12)
.chart-main  { grid-column: span 8; }  → 2/3 lebar halaman
.chart-summary { grid-column: span 4; } → 1/3 lebar halaman
.table-section { grid-column: span 12; } → full width
```

---

## ADVANCED — REAL-WORLD SYSTEMS

---

### SOAL 11: Landing Page Hero Section

**Hard | 12 menit**

```html
<!-- Buat hero section profesional dengan:
  - Split layout: teks di kiri, visual di kanan (Flexbox/Grid)
  - Badge "New Release"
  - Heading besar dengan gradient text
  - Deskripsi & CTA buttons
  - Responsive: stack ke bawah di mobile
  - Stats bar di bawah
-->

<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --primary: #2563EB;
    --primary-dark: #1D4ED8;
    --text: #111827;
    --text-muted: #6B7280;
  }

  body {
    font-family: 'Segoe UI', system-ui, sans-serif;
    background: #FAFAFA;
  }

  /* NAVBAR */
  nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 48px;
    height: 64px;
    background: white;
    border-bottom: 1px solid #F3F4F6;
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .logo { font-weight: 700; font-size: 20px; color: var(--text); }
  .logo span { color: var(--primary); }

  nav ul { display: flex; list-style: none; gap: 32px; }
  nav a { text-decoration: none; color: var(--text-muted); font-size: 15px; }
  nav a:hover { color: var(--text); }

  /* HERO SECTION */
  .hero {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 64px;
    padding: 80px 48px;
    max-width: 1200px;
    margin: 0 auto;
  }

  /* TEKS KIRI */
  .hero-text {}

  .badge-new {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: #EFF6FF;
    border: 1px solid #BFDBFE;
    color: var(--primary);
    padding: 6px 14px;
    border-radius: 999px;
    font-size: 13px;
    font-weight: 500;
    margin-bottom: 24px;
  }

  .hero-title {
    font-size: clamp(32px, 4vw, 52px);
    font-weight: 800;
    line-height: 1.15;
    color: var(--text);
    margin-bottom: 20px;
  }

  .hero-title .gradient {
    background: linear-gradient(135deg, #2563EB, #7C3AED);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .hero-desc {
    font-size: 17px;
    color: var(--text-muted);
    line-height: 1.7;
    margin-bottom: 36px;
    max-width: 480px;
  }

  .btn-group {
    display: flex;
    gap: 16px;
    align-items: center;
    flex-wrap: wrap;
  }

  .btn-primary {
    background: var(--primary);
    color: white;
    padding: 14px 28px;
    border-radius: 8px;
    font-size: 16px;
    font-weight: 600;
    text-decoration: none;
    transition: background 0.2s, transform 0.1s;
  }
  .btn-primary:hover {
    background: var(--primary-dark);
    transform: translateY(-1px);
  }

  .btn-secondary {
    color: var(--text);
    padding: 14px 28px;
    border-radius: 8px;
    font-size: 16px;
    font-weight: 500;
    text-decoration: none;
    border: 1px solid #E5E7EB;
    background: white;
    transition: border-color 0.2s;
  }
  .btn-secondary:hover { border-color: #9CA3AF; }

  /* VISUAL KANAN */
  .hero-visual {
    background: linear-gradient(135deg, #EFF6FF 0%, #F5F3FF 100%);
    border-radius: 24px;
    padding: 48px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    box-shadow: 0 20px 60px rgba(37,99,235,0.1);
  }

  .code-window {
    background: #1F2937;
    border-radius: 12px;
    overflow: hidden;
  }

  .code-header {
    background: #111827;
    padding: 10px 16px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .dot-red    { width: 10px; height: 10px; border-radius: 50%; background: #EF4444; }
  .dot-yellow { width: 10px; height: 10px; border-radius: 50%; background: #F59E0B; }
  .dot-green  { width: 10px; height: 10px; border-radius: 50%; background: #10B981; }

  .code-body {
    padding: 20px;
    font-family: 'Courier New', monospace;
    font-size: 13px;
    line-height: 1.8;
    color: #E5E7EB;
  }

  .code-body .kw  { color: #93C5FD; }
  .code-body .fn  { color: #6EE7B7; }
  .code-body .str { color: #FCA5A5; }
  .code-body .cmt { color: #6B7280; font-style: italic; }

  /* STATS BAR */
  .stats-bar {
    background: white;
    border-top: 1px solid #F3F4F6;
    border-bottom: 1px solid #F3F4F6;
  }

  .stats-inner {
    display: flex;
    justify-content: space-around;
    align-items: center;
    padding: 32px 48px;
    max-width: 1200px;
    margin: 0 auto;
    gap: 32px;
  }

  .stat-item {
    text-align: center;
  }

  .stat-item .number {
    font-size: 32px;
    font-weight: 800;
    color: var(--text);
    line-height: 1;
  }

  .stat-item .desc {
    font-size: 14px;
    color: var(--text-muted);
    margin-top: 6px;
  }

  .stat-divider {
    width: 1px;
    height: 48px;
    background: #E5E7EB;
  }
</style>

<nav>
  <div class="logo">code<span>camp</span></div>
  <ul>
    <li><a href="#">Materi</a></li>
    <li><a href="#">Bootcamp</a></li>
    <li><a href="#">Alumni</a></li>
    <li><a href="#">Blog</a></li>
  </ul>
  <a href="#" class="btn-primary" style="padding: 10px 20px; font-size: 14px;">Daftar Sekarang</a>
</nav>

<section class="hero">
  <div class="hero-text">
    <div class="badge-new">🚀 Batch 1 · 2026</div>
    <h1 class="hero-title">
      Belajar <span class="gradient">Full Stack<br>Web Dev</span><br>
      dari Nol ke Pro
    </h1>
    <p class="hero-desc">
      Program intensif 3 bulan yang dirancang oleh praktisi industri.
      Dari HTML, CSS, JavaScript, React, hingga deploy ke production.
    </p>
    <div class="btn-group">
      <a href="#" class="btn-primary">Mulai Belajar →</a>
      <a href="#" class="btn-secondary">Lihat Kurikulum</a>
    </div>
  </div>

  <div class="hero-visual">
    <div class="code-window">
      <div class="code-header">
        <div class="dot-red"></div>
        <div class="dot-yellow"></div>
        <div class="dot-green"></div>
      </div>
      <div class="code-body">
        <span class="cmt">// CSS Layout - Day 25</span><br>
        <span class="kw">.dashboard</span> {<br>
        &nbsp;&nbsp;<span class="fn">display</span>: <span class="str">grid</span>;<br>
        &nbsp;&nbsp;<span class="fn">grid-template-columns</span>:<br>
        &nbsp;&nbsp;&nbsp;&nbsp;<span class="str">repeat(12, 1fr)</span>;<br>
        &nbsp;&nbsp;<span class="fn">gap</span>: <span class="str">20px</span>;<br>
        }<br><br>
        <span class="kw">.stat-card</span> {<br>
        &nbsp;&nbsp;<span class="fn">grid-column</span>: <span class="str">span 3</span>;<br>
        }<br>
      </div>
    </div>
  </div>
</section>

<div class="stats-bar">
  <div class="stats-inner">
    <div class="stat-item">
      <div class="number">500+</div>
      <div class="desc">Alumni Berhasil</div>
    </div>
    <div class="stat-divider"></div>
    <div class="stat-item">
      <div class="number">92%</div>
      <div class="desc">Langsung Kerja</div>
    </div>
    <div class="stat-divider"></div>
    <div class="stat-item">
      <div class="number">50+</div>
      <div class="desc">Perusahaan Partner</div>
    </div>
    <div class="stat-divider"></div>
    <div class="stat-item">
      <div class="number">4.9★</div>
      <div class="desc">Rating Alumni</div>
    </div>
  </div>
</div>
```

---

### SOAL 12: Responsive Layout dengan Media Query

**Hard | 10 menit**

```html
<!-- Buat layout yang berubah di 3 breakpoint:
  Desktop  (> 1024px): sidebar + 3-col content
  Tablet   (768-1024px): no sidebar, 2-col content
  Mobile   (< 768px): stacked, 1-col
-->

<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --sidebar-width: 260px;
    --gap: 24px;
  }

  body {
    font-family: system-ui;
    background: #F3F4F6;
    color: #374151;
  }

  /* ===== HEADER ===== */
  .header {
    background: #1F2937;
    color: white;
    padding: 0 24px;
    height: 56px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: sticky;
    top: 0;
    z-index: 200;
  }

  .hamburger {
    display: none; /* tampil saat mobile */
    background: none;
    border: none;
    color: white;
    font-size: 20px;
    cursor: pointer;
  }

  /* ===== LAYOUT CONTAINER ===== */
  .layout {
    display: flex;
    min-height: calc(100vh - 56px);
  }

  /* ===== SIDEBAR ===== */
  .sidebar {
    width: var(--sidebar-width);
    background: white;
    border-right: 1px solid #E5E7EB;
    padding: 24px 0;
    flex-shrink: 0; /* tidak menyusut */
  }

  .sidebar-title {
    padding: 0 20px 12px;
    font-size: 11px;
    font-weight: 600;
    color: #9CA3AF;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  .sidebar-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 20px;
    color: #374151;
    cursor: pointer;
    font-size: 14px;
    transition: background 0.15s;
  }
  .sidebar-item:hover, .sidebar-item.active {
    background: #EFF6FF;
    color: #2563EB;
    border-right: 3px solid #2563EB;
  }

  /* ===== CONTENT AREA ===== */
  .content {
    flex: 1;
    padding: var(--gap);
    overflow-y: auto;
  }

  .content h2 {
    font-size: 20px;
    margin-bottom: var(--gap);
    color: #111827;
  }

  /* ===== ARTICLE GRID (di dalam content) ===== */
  .article-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr); /* 3 kolom default */
    gap: var(--gap);
  }

  .article-card {
    background: white;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 1px 3px rgba(0,0,0,0.08);
  }

  .article-thumb {
    height: 140px;
    background: linear-gradient(135deg, #3B82F6, #8B5CF6);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 40px;
  }

  .article-body { padding: 16px; }
  .article-tag {
    font-size: 11px;
    color: #3B82F6;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 6px;
  }
  .article-title {
    font-size: 15px;
    font-weight: 600;
    color: #111827;
    margin-bottom: 8px;
    line-height: 1.4;
  }
  .article-meta {
    font-size: 12px;
    color: #9CA3AF;
  }

  /* ===== TABLET (768px - 1024px) ===== */
  @media (max-width: 1024px) {
    .sidebar {
      display: none; /* sembunyikan sidebar */
    }

    .article-grid {
      grid-template-columns: repeat(2, 1fr); /* 2 kolom */
    }
  }

  /* ===== MOBILE (< 768px) ===== */
  @media (max-width: 768px) {
    .hamburger {
      display: block; /* tampilkan hamburger */
    }

    .article-grid {
      grid-template-columns: 1fr; /* 1 kolom */
    }

    .content {
      padding: 16px;
    }
  }
</style>

<div class="header">
  <span style="font-weight:700;">📚 LearningApp</span>
  <button class="hamburger">☰</button>
</div>

<div class="layout">
  <aside class="sidebar">
    <div class="sidebar-title">Menu</div>
    <div class="sidebar-item active">🏠 Dashboard</div>
    <div class="sidebar-item">📖 Materi</div>
    <div class="sidebar-item">✅ Exercise</div>
    <div class="sidebar-item">📊 Progress</div>
    <br>
    <div class="sidebar-title">Modul</div>
    <div class="sidebar-item">HTML Basics</div>
    <div class="sidebar-item">CSS Layout</div>
    <div class="sidebar-item">JavaScript</div>
    <div class="sidebar-item">React</div>
  </aside>

  <main class="content">
    <h2>Artikel Belajar</h2>
    <div class="article-grid">
      <div class="article-card">
        <div class="article-thumb">🏗️</div>
        <div class="article-body">
          <div class="article-tag">HTML</div>
          <div class="article-title">Semantic HTML untuk SEO yang Lebih Baik</div>
          <div class="article-meta">5 Feb 2026 · 8 menit baca</div>
        </div>
      </div>
      <div class="article-card">
        <div class="article-thumb" style="background: linear-gradient(135deg, #10B981, #3B82F6);">🎨</div>
        <div class="article-body">
          <div class="article-tag">CSS</div>
          <div class="article-title">Flexbox vs Grid: Kapan Harus Pakai Yang Mana?</div>
          <div class="article-meta">10 Feb 2026 · 12 menit baca</div>
        </div>
      </div>
      <div class="article-card">
        <div class="article-thumb" style="background: linear-gradient(135deg, #F59E0B, #EF4444);">⚡</div>
        <div class="article-body">
          <div class="article-tag">JavaScript</div>
          <div class="article-title">Async/Await: Cara Modern Tangani Asynchronous JS</div>
          <div class="article-meta">15 Feb 2026 · 10 menit baca</div>
        </div>
      </div>
      <div class="article-card">
        <div class="article-thumb" style="background: linear-gradient(135deg, #8B5CF6, #EC4899);">⚛️</div>
        <div class="article-body">
          <div class="article-tag">React</div>
          <div class="article-title">useState vs useReducer: Pilih yang Tepat</div>
          <div class="article-meta">18 Feb 2026 · 15 menit baca</div>
        </div>
      </div>
      <div class="article-card">
        <div class="article-thumb" style="background: linear-gradient(135deg, #06B6D4, #3B82F6);">🗄️</div>
        <div class="article-body">
          <div class="article-tag">Database</div>
          <div class="article-title">SQL Join Explained: INNER, LEFT, RIGHT, FULL</div>
          <div class="article-meta">20 Feb 2026 · 11 menit baca</div>
        </div>
      </div>
      <div class="article-card">
        <div class="article-thumb" style="background: linear-gradient(135deg, #10B981, #F59E0B);">🚀</div>
        <div class="article-body">
          <div class="article-tag">Deploy</div>
          <div class="article-title">Deploy Aplikasi React ke Vercel dalam 5 Menit</div>
          <div class="article-meta">22 Feb 2026 · 6 menit baca</div>
        </div>
      </div>
    </div>
  </main>
</div>
```

---

## CHALLENGE: Mini Project

---

### SOAL 13: Professional Website Layout

**Hard | 25 menit**

```
Buat halaman landing page lengkap untuk sebuah startup tech
menggunakan CSS Grid + Flexbox + Position.

REQUIREMENTS:
1. Sticky Navbar
   - Logo kiri, menu tengah, CTA button kanan
   - Background transparan → putih saat scroll (pakai CSS, bukan JS)

2. Hero Section (CSS Grid, 2 kolom)
   - Kiri: Badge, H1 besar, deskripsi, 2 tombol
   - Kanan: Card "mockup" dengan statistik
   - Min-height: 100vh

3. Features Section (CSS Grid)
   - Judul section di tengah
   - 3 feature cards (icon + judul + deskripsi)
   - Responsive: 3 kolom → 1 kolom di mobile

4. Pricing Section (Flexbox)
   - 3 kartu harga (Starter, Pro, Enterprise)
   - Kartu Pro diberi highlight (border + shadow)
   - Setiap kartu: nama plan, harga, list fitur, tombol

5. Footer (CSS Grid, 4 kolom)
   - Kolom 1: Logo + deskripsi singkat
   - Kolom 2-4: Link navigasi per kategori
   - Baris bawah: copyright + social icons

KRITERIA PENILAIAN:
  ✓ Layout tidak rusak di berbagai ukuran layar
  ✓ Menggunakan CSS Grid untuk page structure
  ✓ Menggunakan Flexbox untuk komponen dalam
  ✓ Menggunakan position untuk elemen dekoratif
  ✓ CSS Variables untuk warna dan spacing
  ✓ Tidak ada konten yang overflow tak sengaja
```

---

## Ada Pertanyaan?

---

## Terima Kasih.
