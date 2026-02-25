# Mastering CSS & Web Page Layout
Batch 1 | Bootcamp Full Stack Web Developer

---

## Agenda Kita Hari Ini

- CSS Syntax & Cara Menyisipkan CSS (15 menit)
- Selector, Specificity & Cascade (25 menit)
- Color, Typography & Font (20 menit)
- Box Model (20 menit)
- Display & Position (20 menit)
- Flexbox (25 menit)
- CSS Grid (25 menit)
- Praktik: Applying Visual Branding (20 menit)

---

## CSS Syntax & Cara Menyisipkan

---

### Sintaks Dasar CSS

```css
/* Selector    Property    Value  */
   h1       {  color    :  blue ; }

/* Satu selector, banyak deklarasi */
p {
  color: #333333;
  font-size: 16px;
  line-height: 1.6;
  margin-bottom: 16px;
}
```

---

### 3 Cara Menyisipkan CSS

```html
<!-- 1. INLINE — langsung di elemen (prioritas tertinggi, hindari!) -->
<h1 style="color: blue; font-size: 32px;">Judul</h1>

<!-- 2. INTERNAL — di dalam <style> di <head> -->
<head>
  <style>
    h1 { color: blue; }
    p  { font-size: 16px; }
  </style>
</head>

<!-- 3. EXTERNAL — file .css terpisah (REKOMENDASI!) -->
<head>
  <link rel="stylesheet" href="style.css">
</head>
```

```
KAPAN PAKAI APA?
  Inline    → Jangan kecuali dynamic style via JS
  Internal  → Quick prototype, email HTML
  External  → Semua project nyata (reusable, maintainable)
```

---

## Selector

---

### Jenis-Jenis Selector

```css
/* ===== BASIC SELECTOR ===== */

/* Element (type) selector */
h1 { color: navy; }
p  { font-size: 16px; }

/* Class selector (.) — bisa dipakai berulang */
.btn        { padding: 8px 16px; }
.btn-primary { background: blue; }

/* ID selector (#) — UNIK per halaman */
#header { background: #1F2937; }

/* Universal selector */
* { box-sizing: border-box; margin: 0; padding: 0; }

/* ===== COMBINATOR ===== */

/* Descendant (spasi): semua p di dalam .card (berapapun dalamnya) */
.card p { color: #555; }

/* Child (>): hanya p LANGSUNG di dalam .card */
.card > p { font-weight: bold; }

/* Adjacent sibling (+): h2 yang LANGSUNG setelah .intro */
.intro + h2 { margin-top: 0; }

/* General sibling (~): semua p setelah h2 dalam parent yang sama */
h2 ~ p { color: #666; }

/* ===== ATTRIBUTE SELECTOR ===== */
a[href]              { text-decoration: underline; }
input[type="email"]  { border-color: blue; }
a[href^="https"]     { color: green; }  /* mulai dengan */
a[href$=".pdf"]      { color: red; }    /* berakhir dengan */
a[href*="dibimbing"] { font-weight: bold; } /* mengandung */

/* ===== PSEUDO-CLASS ===== */
a:hover     { color: darkblue; }
a:focus     { outline: 2px solid blue; }
button:active { transform: scale(0.98); }
input:disabled { background: #F3F4F6; }
input:checked  { accent-color: blue; }

li:first-child  { font-weight: bold; }
li:last-child   { border-bottom: none; }
li:nth-child(2) { background: #F0F0F0; }
li:nth-child(odd)  { background: #FAFAFA; }
li:nth-child(even) { background: #F0F0F0; }

/* ===== PSEUDO-ELEMENT ===== */
p::first-line  { font-weight: bold; }
p::first-letter { font-size: 2em; float: left; }
.btn::before   { content: "→ "; }
.btn::after    { content: " ←"; }
::placeholder  { color: #9CA3AF; }
::selection    { background: #BFDBFE; }
```

---

### CSS Specificity — Siapa yang Menang?

```
Specificity dihitung sebagai (A, B, C, D):

  A = Inline style       → (1, 0, 0, 0)  = 1000
  B = ID selector (#)    → (0, 1, 0, 0)  = 100
  C = Class, attribute,  → (0, 0, 1, 0)  = 10
      pseudo-class
  D = Element, pseudo-   → (0, 0, 0, 1)  = 1
      element

Contoh:
  p              → (0,0,0,1) = 1
  .card          → (0,0,1,0) = 10
  #header        → (0,1,0,0) = 100
  .card p        → (0,0,1,1) = 11
  #header .nav a → (0,1,1,1) = 111
  style=""       → (1,0,0,0) = 1000
  !important     → Menang semua (hindari kecuali terpaksa!)
```

```css
/* Contoh konflik: */
p { color: blue; }           /* specificity: 1  */
.text { color: red; }        /* specificity: 10 */
#intro p { color: green; }   /* specificity: 101 */

/* <p class="text" id="..." dalam #intro> → HIJAU (101 menang) */
```

---

## Color & Typography

---

### Warna di CSS

```css
/* Named colors */
color: red;
color: blue;
color: transparent;

/* Hex */
color: #FF0000;    /* merah */
color: #3B82F6;    /* biru */
color: #333;       /* shorthand untuk #333333 */

/* RGB & RGBA */
color: rgb(59, 130, 246);
color: rgba(59, 130, 246, 0.5);  /* alpha: 0-1 */

/* HSL & HSLA */
color: hsl(217, 91%, 60%);
color: hsla(217, 91%, 60%, 0.8);

/* Variabel CSS (custom properties) */
:root {
  --primary: #2563EB;
  --text: #1F2937;
  --bg: #F9FAFB;
}

h1 { color: var(--primary); }
body { background-color: var(--bg); color: var(--text); }

/* Gradients */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
background: radial-gradient(circle, #3B82F6, #1E3A8A);
```

---

### Typography

```css
/* Font Family */
font-family: 'Inter', 'Segoe UI', sans-serif;
/* Browser coba dari kiri, fallback ke kanan */

/* Import Google Fonts di HTML */
/* <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet"> */

/* Font Size */
font-size: 16px;    /* pixels — absolute */
font-size: 1rem;    /* relative to root (html font-size) */
font-size: 1.5em;   /* relative to parent font-size */
font-size: clamp(16px, 2vw, 24px); /* responsive! */

/* Font Weight */
font-weight: 400;   /* Regular */
font-weight: 500;   /* Medium */
font-weight: 600;   /* SemiBold */
font-weight: 700;   /* Bold */
font-weight: bold;  /* = 700 */

/* Font Style */
font-style: normal;
font-style: italic;

/* Line Height */
line-height: 1.5;      /* 1.5x font-size (rekomendasi body) */
line-height: 1.2;      /* untuk heading */
line-height: 24px;     /* fixed */

/* Letter Spacing */
letter-spacing: 0.05em;   /* sedikit renggang */
letter-spacing: -0.02em;  /* sedikit rapat (untuk heading besar) */

/* Text Alignment */
text-align: left;
text-align: center;
text-align: right;
text-align: justify;

/* Text Transform */
text-transform: uppercase;
text-transform: lowercase;
text-transform: capitalize;

/* Text Decoration */
text-decoration: none;         /* hilangkan underline link */
text-decoration: underline;
text-decoration: line-through; /* coret */

/* Text Overflow */
white-space: nowrap;
overflow: hidden;
text-overflow: ellipsis;       /* teks... jika overflow */

/* Multi-line clamp */
display: -webkit-box;
-webkit-line-clamp: 3;
-webkit-box-orient: vertical;
overflow: hidden;
```

---

## Box Model

---

### Apa itu Box Model?

```
Setiap elemen HTML adalah sebuah kotak (box):

  ┌─────────────────────────────────────────┐
  │               MARGIN                    │  ← Jarak luar
  │   ┌─────────────────────────────────┐   │
  │   │            BORDER               │   │  ← Garis tepi
  │   │   ┌─────────────────────────┐   │   │
  │   │   │         PADDING         │   │   │  ← Jarak dalam
  │   │   │   ┌─────────────────┐   │   │   │
  │   │   │   │                 │   │   │   │
  │   │   │   │    CONTENT      │   │   │   │  ← Konten
  │   │   │   │  (width/height) │   │   │   │
  │   │   │   │                 │   │   │   │
  │   │   │   └─────────────────┘   │   │   │
  │   │   └─────────────────────────┘   │   │
  │   └─────────────────────────────────┘   │
  └─────────────────────────────────────────┘
```

---

### Box Model Properties

```css
.card {
  /* CONTENT */
  width: 300px;
  height: 200px;
  min-width: 200px;
  max-width: 100%;
  min-height: 100px;
  max-height: 500px;

  /* PADDING (jarak dalam: konten ke border) */
  padding: 16px;                /* semua sisi */
  padding: 8px 16px;            /* atas-bawah | kiri-kanan */
  padding: 8px 16px 12px 16px;  /* atas | kanan | bawah | kiri */
  padding-top: 8px;
  padding-right: 16px;
  padding-bottom: 12px;
  padding-left: 16px;

  /* BORDER */
  border: 1px solid #E5E7EB;
  border-width: 1px;
  border-style: solid; /* solid | dashed | dotted | none */
  border-color: #E5E7EB;
  border-radius: 8px;   /* rounded corners */
  border-radius: 50%;   /* lingkaran (untuk elemen persegi) */
  border-top: 2px solid blue;  /* satu sisi */

  /* MARGIN (jarak luar: border ke elemen lain) */
  margin: 16px;
  margin: 8px auto;           /* auto = center horizontal */
  margin: 0 auto;             /* center block element */
  margin-top: 8px;
  margin-bottom: 24px;

  /* Margin collapse: margin atas + bawah tidak dijumlah,
     yang dipakai adalah yang LEBIH BESAR */
}

/* BOX SIZING (sangat penting!) */
* {
  box-sizing: border-box;
  /* Width/height TERMASUK padding + border */
  /* Default: content-box (width hanya content) */
}

/* Contoh perbedaan: */
.content-box {
  box-sizing: content-box; /* default */
  width: 200px;
  padding: 20px;
  /* Total width = 200 + 20 + 20 = 240px */
}

.border-box {
  box-sizing: border-box; /* REKOMENDASI */
  width: 200px;
  padding: 20px;
  /* Total width = 200px (padding sudah masuk) */
}
```

---

## Display & Position

---

### Display Property

```css
/* BLOCK: ambil lebar penuh, mulai baris baru */
display: block;

/* INLINE: mengalir dalam teks, width/height tidak berlaku */
display: inline;

/* INLINE-BLOCK: mengalir dalam teks TAPI bisa set width/height */
display: inline-block;

/* NONE: sembunyi sepenuhnya (tidak ada di layout) */
display: none;

/* FLEX: untuk layout 1 dimensi (baris/kolom) */
display: flex;

/* GRID: untuk layout 2 dimensi (baris + kolom) */
display: grid;
```

---

### Position Property

```css
/* STATIC (default): mengikuti flow dokumen normal */
position: static;

/* RELATIVE: bergeser relatif dari posisi normal, MASIH di flow */
.item {
  position: relative;
  top: 10px;    /* geser 10px ke bawah dari posisi normal */
  left: 20px;   /* geser 20px ke kanan */
}

/* ABSOLUTE: keluar dari flow, relatif ke parent yang position != static */
.tooltip {
  position: absolute;
  top: 0;
  right: 0;
  /* Relatif ke parent terdekat yang position: relative/absolute/fixed */
}

/* FIXED: relatif ke viewport, tetap saat scroll */
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 100;
}

/* STICKY: gabungan relative + fixed */
.sidebar-header {
  position: sticky;
  top: 16px;  /* tetap di 16px dari atas saat scroll */
}

/* Z-INDEX: layer stacking (hanya berlaku pada positioned elements) */
.modal   { z-index: 1000; }
.overlay { z-index: 999; }
.navbar  { z-index: 100; }
```

---

## Flexbox

---

### Flexbox — Layout 1 Dimensi

```
FLEXBOX = Layout system untuk satu arah (row/column)

Container (Flex Parent)    Items (Flex Children)
  ┌──────────────────────────────────────────────┐
  │  ┌────────┐  ┌────────┐  ┌────────┐          │
  │  │ Item 1 │  │ Item 2 │  │ Item 3 │          │
  │  └────────┘  └────────┘  └────────┘          │
  └──────────────────────────────────────────────┘
  ←────────────── Main Axis (flex-direction) ───────→
  ↑
  Cross Axis (tegak lurus main axis)
```

---

### Flexbox Container Properties

```css
.container {
  display: flex;

  /* DIRECTION: arah utama */
  flex-direction: row;            /* → kiri ke kanan (default) */
  flex-direction: row-reverse;    /* ← kanan ke kiri */
  flex-direction: column;         /* ↓ atas ke bawah */
  flex-direction: column-reverse; /* ↑ bawah ke atas */

  /* WRAP: boleh pindah baris? */
  flex-wrap: nowrap;  /* (default) semua satu baris */
  flex-wrap: wrap;    /* pindah baris jika penuh */

  /* JUSTIFY-CONTENT: alignment di main axis */
  justify-content: flex-start;    /* [ ■ ■ ■         ] */
  justify-content: flex-end;      /* [         ■ ■ ■ ] */
  justify-content: center;        /* [    ■ ■ ■      ] */
  justify-content: space-between; /* [ ■    ■    ■   ] */
  justify-content: space-around;  /* [  ■   ■   ■   ] */
  justify-content: space-evenly;  /* [   ■   ■   ■  ] */

  /* ALIGN-ITEMS: alignment di cross axis (satu baris) */
  align-items: stretch;    /* (default) regangkan */
  align-items: flex-start; /* atas */
  align-items: flex-end;   /* bawah */
  align-items: center;     /* tengah */

  /* ALIGN-CONTENT: alignment di cross axis (multi-baris) */
  align-content: flex-start;
  align-content: center;
  align-content: space-between;

  /* GAP: jarak antar item */
  gap: 16px;           /* semua arah */
  gap: 16px 24px;      /* row-gap | column-gap */
  row-gap: 16px;
  column-gap: 24px;
}
```

---

### Flexbox Item Properties

```css
.item {
  /* FLEX-GROW: seberapa besar item tumbuh mengisi ruang sisa */
  flex-grow: 0;   /* (default) tidak tumbuh */
  flex-grow: 1;   /* tumbuh proporsional */
  flex-grow: 2;   /* tumbuh 2x lebih dari yang flex-grow: 1 */

  /* FLEX-SHRINK: seberapa besar item menyusut jika penuh */
  flex-shrink: 1; /* (default) boleh menyusut */
  flex-shrink: 0; /* tidak boleh menyusut */

  /* FLEX-BASIS: ukuran awal sebelum tumbuh/susut */
  flex-basis: auto;   /* (default) gunakan width/height */
  flex-basis: 200px;
  flex-basis: 25%;

  /* SHORTHAND: flex: grow shrink basis */
  flex: 1;          /* = flex: 1 1 0% */
  flex: 0 0 200px;  /* tidak tumbuh, tidak susut, 200px */
  flex: auto;       /* = flex: 1 1 auto */

  /* ALIGN-SELF: override align-items untuk item ini saja */
  align-self: center;
  align-self: flex-end;

  /* ORDER: urutan tampil (bukan urutan HTML) */
  order: 0;   /* (default) */
  order: -1;  /* tampil pertama */
  order: 2;   /* tampil belakang */
}
```

---

### Flexbox — Pola Umum

```css
/* ===== CENTERING (paling sering dipakai!) ===== */
.center-all {
  display: flex;
  justify-content: center;
  align-items: center;
}

/* ===== NAVBAR ===== */
.navbar {
  display: flex;
  justify-content: space-between; /* logo kiri, menu kanan */
  align-items: center;
  padding: 0 24px;
}

/* ===== CARD GRID (wrap) ===== */
.card-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}
.card {
  flex: 1 1 280px; /* tumbuh, susut, min 280px */
  /* Otomatis jadi 1-4 kolom tergantung lebar viewport */
}

/* ===== SIDEBAR LAYOUT ===== */
.layout {
  display: flex;
  gap: 24px;
}
.sidebar { flex: 0 0 250px; }  /* lebar tetap 250px */
.content { flex: 1; }          /* sisanya untuk konten */

/* ===== FOOTER STICKY (push ke bawah) ===== */
body {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
main   { flex: 1; }  /* main mengambil semua ruang sisa */
footer { }           /* footer tetap di bawah */
```

---

## CSS Grid

---

### CSS Grid — Layout 2 Dimensi

```
GRID = Layout system untuk dua arah (baris + kolom)

  Column 1    Column 2    Column 3
  ┌──────────┬──────────┬──────────┐ ← Row 1
  │          │          │          │
  ├──────────┼──────────┼──────────┤ ← Row 2
  │          │          │          │
  ├──────────┼──────────┼──────────┤ ← Row 3
  │          │          │          │
  └──────────┴──────────┴──────────┘

Kapan pakai Flex vs Grid?
  Flex: layout SATU dimensi (row ATAU column)
        Contoh: navbar, card list, centering
  Grid: layout DUA dimensi (row DAN column)
        Contoh: halaman penuh, dashboard, galeri
```

---

### Grid Container Properties

```css
.container {
  display: grid;

  /* DEFINE COLUMNS */
  grid-template-columns: 200px 200px 200px;   /* 3 kolom 200px */
  grid-template-columns: 1fr 2fr 1fr;          /* 1:2:1 ratio */
  grid-template-columns: repeat(3, 1fr);       /* 3 kolom sama lebar */
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); /* responsive! */

  /* DEFINE ROWS */
  grid-template-rows: 80px 1fr 60px;  /* header | main | footer */
  grid-auto-rows: 200px;              /* baris otomatis = 200px */
  grid-auto-rows: minmax(150px, auto); /* min 150px, max auto */

  /* GAP */
  gap: 24px;
  column-gap: 24px;
  row-gap: 16px;

  /* ALIGNMENT */
  justify-items: start | end | center | stretch;  /* horizontal item */
  align-items: start | end | center | stretch;    /* vertikal item */
  justify-content: start | center | space-between; /* grid dalam container */
  align-content: start | center | space-between;

  /* NAMED AREAS */
  grid-template-areas:
    "header  header  header"
    "sidebar content content"
    "footer  footer  footer";
}
```

---

### Grid Item Properties

```css
.item {
  /* SPAN: item mengambil berapa baris/kolom */
  grid-column: 1 / 3;       /* dari kolom 1 sampai 3 */
  grid-column: 1 / span 2;  /* mulai kolom 1, span 2 */
  grid-column: span 2;      /* span 2 dari posisi otomatis */

  grid-row: 1 / 3;
  grid-row: span 2;

  /* NAMED AREA */
  grid-area: header;    /* sesuaikan dengan grid-template-areas */
  grid-area: sidebar;
  grid-area: content;
  grid-area: footer;

  /* SELF ALIGNMENT */
  justify-self: center;
  align-self: end;
}
```

---

### Grid — Layout Halaman Penuh

```css
/* ===== CLASSIC PAGE LAYOUT ===== */
.page {
  display: grid;
  grid-template-columns: 250px 1fr;
  grid-template-rows: 64px 1fr 48px;
  grid-template-areas:
    "header  header"
    "sidebar content"
    "footer  footer";
  min-height: 100vh;
}

.header  { grid-area: header; }
.sidebar { grid-area: sidebar; }
.content { grid-area: content; }
.footer  { grid-area: footer; }

/* ===== RESPONSIVE CARD GRID ===== */
.products {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  /* auto-fill: isi sebanyak mungkin kolom
     minmax(280px, 1fr): minimal 280px, maksimal 1fr */
  gap: 24px;
}
/* Otomatis responsive! 4 kolom di desktop, 2 di tablet, 1 di mobile */

/* ===== DASHBOARD LAYOUT ===== */
.dashboard {
  display: grid;
  grid-template-columns: repeat(12, 1fr); /* 12-column grid */
  gap: 16px;
}
.stat-card   { grid-column: span 3; }  /* 4 per baris */
.chart-main  { grid-column: span 8; }  /* 2/3 lebar */
.chart-side  { grid-column: span 4; }  /* 1/3 lebar */
.table-full  { grid-column: span 12; } /* full width */
```

---

## Studi Kasus: CSS untuk Company Homepage

```css
/* ===== RESET & BASE ===== */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  --primary: #2563EB;
  --primary-dark: #1D4ED8;
  --text: #1F2937;
  --text-secondary: #6B7280;
  --bg: #FFFFFF;
  --bg-secondary: #F9FAFB;
  --border: #E5E7EB;
  --radius: 8px;
  --shadow: 0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06);
}

body {
  font-family: 'Inter', system-ui, sans-serif;
  font-size: 16px;
  line-height: 1.6;
  color: var(--text);
  background: var(--bg);
}

/* ===== NAVBAR ===== */
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 24px;
  height: 64px;
  background: var(--bg);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 100;
}

nav ul {
  display: flex;
  list-style: none;
  gap: 32px;
}

nav a {
  text-decoration: none;
  color: var(--text-secondary);
  font-weight: 500;
  transition: color 0.2s;
}

nav a:hover { color: var(--primary); }

/* ===== HERO ===== */
#hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 96px 24px;
  background: linear-gradient(135deg, #EFF6FF 0%, #FFFFFF 100%);
}

#hero h1 {
  font-size: clamp(28px, 5vw, 48px);
  font-weight: 700;
  line-height: 1.2;
  color: var(--text);
  max-width: 640px;
  margin-bottom: 24px;
}

/* ===== FEATURES GRID ===== */
#features {
  padding: 80px 24px;
  max-width: 1200px;
  margin: 0 auto;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 32px;
  margin-top: 48px;
}

.feature-card {
  padding: 32px;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}
```

---

## Rangkuman — Summary

```
CSS SYNTAX:
  selector { property: value; }
  3 cara: inline | internal | external (gunakan external!)

SELECTOR:
  element  .class  #id  *
  Kombinator: " " > + ~
  Pseudo-class: :hover :focus :nth-child()
  Pseudo-element: ::before ::after ::placeholder

SPECIFICITY:
  inline(1000) > #id(100) > .class(10) > element(1)
  !important menang semua (hindari!)

BOX MODEL:
  Content → Padding → Border → Margin
  Selalu pakai: box-sizing: border-box

DISPLAY:
  block | inline | inline-block | none | flex | grid

POSITION:
  static | relative | absolute | fixed | sticky
  z-index untuk stacking

FLEXBOX (1D):
  Container: display:flex, flex-direction, justify-content,
             align-items, flex-wrap, gap
  Item: flex-grow, flex-shrink, flex-basis, flex, align-self

CSS GRID (2D):
  Container: display:grid, grid-template-columns/rows,
             grid-template-areas, gap
  Item: grid-column, grid-row, grid-area
  Pola responsive: repeat(auto-fill, minmax(250px, 1fr))

TIPS:
  Gunakan CSS Variables (:root { --var: value; })
  Mobile-first dengan media queries
  Prefer Flexbox untuk komponen, Grid untuk layout halaman
```

---

## Ada Pertanyaan?

---

## Terima Kasih.
