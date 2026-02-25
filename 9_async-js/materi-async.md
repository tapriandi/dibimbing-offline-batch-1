# JavaScript Async: Callbacks, Promises, Async/Await
Batch 1 | Bootcamp Full Stack Web Developer

---

## Agenda Kita Hari Ini

- Intro: Sync vs Async & Event Loop (15 menit)
- Callback (25 menit)
- Promise (30 menit)
- Async / Await (30 menit)
- Error Handling di Async Code (15 menit)
- Praktik & Exercise (15 menit)

---

## Intro: Sync vs Async

---

### JavaScript itu Single-Threaded

```
Single-threaded = hanya bisa mengerjakan SATU hal sekaligus

Bayangkan kasir restoran yang sendiri:
  - Ambil pesanan customer 1
  - Ambil pesanan customer 2  <- harus TUNGGU customer 1 selesai
  - Ambil pesanan customer 3  <- harus TUNGGU customer 2 selesai

Masalah: kalau ada operasi LAMA (misal fetch data dari server),
seluruh program ikut BEKU menunggu!
```

---

### Synchronous vs Asynchronous

```javascript
// SYNCHRONOUS: Baris demi baris, urut, blocking
console.log("1. Mulai");
console.log("2. Proses");  // Harus tunggu baris sebelumnya
console.log("3. Selesai");
// Output: 1, 2, 3 (urut)

// ASYNCHRONOUS: Tidak blocking, lanjut dulu
console.log("1. Mulai");

setTimeout(() => {
    console.log("2. Ini datang terlambat (1 detik)");
}, 1000);

console.log("3. Ini jalan duluan!");
// Output: 1, 3, 2  <- Bukan urut!
```

**Analogi baru:** Kamu pesan makanan online (async). Kamu tidak harus diam menunggu kurir datang — kamu bisa ngerjain hal lain, dan kurir akan mengetuk pintu kalau sudah tiba.

---

### Event Loop - Cara JavaScript Bekerja

JavaScript punya 3 komponen utama yang bekerja sama:

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│   CALL STACK    │     │    WEB APIs      │     │ CALLBACK QUEUE  │
│                 │     │                  │     │                 │
│  Kode yang      │     │  setTimeout      │     │  Tugas yang     │
│  sedang         │     │  fetch           │     │  sudah selesai, │
│  berjalan       │     │  addEventListener│     │  nunggu giliran │
│  sekarang       │     │  dll.            │     │                 │
└────────┬────────┘     └────────┬─────────┘     └────────┬────────┘
         │                       │                        │
         └───────────────────────┴────────────────────────┘
                              EVENT LOOP
                   (polisi lalu lintas yang mengatur)
```

**Analogi Restoran:**
```
CALL STACK    = Kasir (hanya bisa handle 1 order sekaligus)
WEB APIs      = Dapur (masak di background, kasir bisa terima order lain)
CALLBACK QUEUE= Antrian nampan siap ambil (sudah selesai, nunggu kasir kosong)
EVENT LOOP    = Lampu tanda "kasir siap" — kalau kasir kosong, ambil dari antrian
```

---

### Event Loop - Step by Step

Kode ini membingungkan bagi pemula:

```javascript
console.log("1. Mulai");

setTimeout(() => {
    console.log("2. Timeout selesai");
}, 1000);

console.log("3. Lanjut");

// Output: 1 → 3 → 2   ← Kenapa bukan 1 → 2 → 3 ???
```

Mari ikuti langkah demi langkah:

```
STEP 1: console.log("1. Mulai") masuk Call Stack
┌──────────────────┐   ┌──────────────┐   ┌───────────────┐
│   CALL STACK     │   │   WEB APIs   │   │ CALLBACK QUEUE│
│                  │   │              │   │               │
│ console.log("1") │   │              │   │               │
└──────────────────┘   └──────────────┘   └───────────────┘
→ Dijalankan, output "1. Mulai", lalu dihapus dari stack

────────────────────────────────────────────────────────────

STEP 2: setTimeout masuk Call Stack
┌──────────────────┐   ┌──────────────┐   ┌───────────────┐
│   CALL STACK     │   │   WEB APIs   │   │ CALLBACK QUEUE│
│                  │   │              │   │               │
│ setTimeout(fn)   │──>│  timer 1000ms│   │               │
└──────────────────┘   └──────────────┘   └───────────────┘
→ setTimeout SEGERA selesai (cuma mendaftarkan timer)
→ fn dikirim ke Web APIs untuk menunggu 1000ms
→ Call Stack kosong lagi, lanjut ke baris berikutnya

────────────────────────────────────────────────────────────

STEP 3: console.log("3. Lanjut") masuk Call Stack
┌──────────────────┐   ┌──────────────┐   ┌───────────────┐
│   CALL STACK     │   │   WEB APIs   │   │ CALLBACK QUEUE│
│                  │   │              │   │               │
│ console.log("3") │   │  timer...    │   │               │
└──────────────────┘   └──────────────┘   └───────────────┘
→ Dijalankan, output "3. Lanjut"
→ Stack kosong. Script selesai.

────────────────────────────────────────────────────────────

STEP 4: 1000ms berlalu, timer selesai
┌──────────────────┐   ┌──────────────┐   ┌───────────────┐
│   CALL STACK     │   │   WEB APIs   │   │ CALLBACK QUEUE│
│                  │   │              │   │               │
│    (kosong)      │   │  ✓ selesai!  │──>│  fn()         │
└──────────────────┘   └──────────────┘   └───────────────┘
→ fn() dipindahkan ke Callback Queue

────────────────────────────────────────────────────────────

STEP 5: Event Loop melihat Call Stack kosong
┌──────────────────┐   ┌──────────────┐   ┌───────────────┐
│   CALL STACK     │   │   WEB APIs   │   │ CALLBACK QUEUE│
│                  │   │              │   │               │
│  fn()        <───────────────────────────  fn()         │
└──────────────────┘   └──────────────┘   └───────────────┘
→ Event Loop memindahkan fn() ke Call Stack
→ fn() dijalankan, output "2. Timeout selesai"
```

**Aturan tunggal Event Loop:**
```
"Cek terus: apakah Call Stack kosong?
 Kalau kosong DAN ada yang nunggu di Queue → pindahkan ke Stack."
```

**Kenapa output-nya 1 → 3 → 2?**
```
"3. Lanjut" keluar duluan karena:
  setTimeout TIDAK menghentikan JavaScript.
  Dia cuma "mendaftarkan tugas ke dapur" lalu JS langsung lanjut.
  Hasilnya: baris setelah setTimeout tetap jalan duluan.
```

**Aturan Event Loop:** Callback queue hanya dieksekusi ketika Call Stack **kosong**.

---

### Kapan Kita Butuh Async?

```javascript
// Operasi-operasi yang BUTUH waktu (async):

// 1. Fetch data dari API/server
fetch("https://api.example.com/users")

// 2. Baca/tulis file (di Node.js)
fs.readFile("data.json", callback)

// 3. Timer
setTimeout(fn, 2000)
setInterval(fn, 1000)

// 4. Database query
db.query("SELECT * FROM users", callback)

// 5. User input / events
button.addEventListener("click", callback)

// Semua ini: "Kerjakan dulu, kasih tahu aku kalau sudah selesai"
```

---

## CALLBACK

---

### Apa itu Callback?

```
CALLBACK = Fungsi yang dikirim sebagai argumen
           ke fungsi lain, untuk dipanggil NANTI

Analogi: Kamu titip pesan ke teman
  "Kalau kamu sudah sampai rumah (nanti),
   tolong telepon aku (callback)."
```

```javascript
// Fungsi biasa
function greet(name) {
    console.log(`Hello, ${name}!`);
}

// Callback: fungsi dikirim sebagai argumen
function doLater(callback, delay) {
    setTimeout(callback, delay);
}

doLater(() => greet("Andi"), 1000); // Dipanggil 1 detik kemudian
```

---

### Callback - Contoh Nyata

```javascript
// setTimeout - callback paling sederhana
setTimeout(() => {
    console.log("Ini muncul setelah 2 detik");
}, 2000);

// Array methods - juga callback!
let numbers = [1, 2, 3, 4, 5];
let doubled = numbers.map(n => n * 2); // (n => n * 2) adalah callback
console.log(doubled); // [2, 4, 6, 8, 10]

// Event listener - callback saat user action
document.querySelector("button").addEventListener("click", function() {
    console.log("Button diklik!"); // Callback saat click terjadi
});

// Simulasi async dengan callback
function fetchUser(id, callback) {
    console.log(`Fetching user ${id}...`);
    setTimeout(() => {
        // Simulasi data dari server
        const user = { id, name: "Andi", email: "andi@mail.com" };
        callback(null, user); // null = tidak ada error
    }, 1000);
}

fetchUser(1, (error, user) => {
    if (error) {
        console.log("Error:", error);
        return;
    }
    console.log("User ditemukan:", user.name);
});
```

---

### Error-First Callback Pattern

```javascript
// Konvensi Node.js: parameter pertama = error
// callback(error, result)
// Jika sukses: callback(null, data)
// Jika gagal:  callback(new Error("pesan"), null)

function divide(a, b, callback) {
    if (b === 0) {
        callback(new Error("Tidak bisa dibagi nol!"), null);
        return;
    }
    callback(null, a / b);
}

// Penggunaan
divide(10, 2, (err, result) => {
    if (err) {
        console.log("Error:", err.message);
        return;
    }
    console.log("Hasil:", result); // 5
});

divide(10, 0, (err, result) => {
    if (err) {
        console.log("Error:", err.message); // "Tidak bisa dibagi nol!"
        return;
    }
    console.log("Hasil:", result);
});
```

---

### Callback Hell - Masalah Callback

```javascript
// Skenario: Login -> Ambil profile -> Ambil orders -> Kirim notifikasi

// CALLBACK HELL (Pyramid of Doom)
login("andi", "pass123", (err, user) => {
    if (err) return console.log(err);

    getProfile(user.id, (err, profile) => {
        if (err) return console.log(err);

        getOrders(profile.id, (err, orders) => {
            if (err) return console.log(err);

            sendNotification(user.email, orders, (err, result) => {
                if (err) return console.log(err);

                console.log("Semua selesai!", result);
                // Ini sudah 4 level dalam... bayangkan 10 level!
            });
        });
    });
});

// Masalah:
// 1. Sulit dibaca (indent terus ke kanan)
// 2. Sulit di-debug
// 3. Error handling di setiap level
// 4. Sulit di-refactor
```

**Solusinya? PROMISE.**

---

## PROMISE

---

### Apa itu Promise?

```
PROMISE = Janji bahwa suatu operasi akan
          selesai di masa depan

Seperti bukti pembayaran dari toko online:
  "Barang kamu SEDANG diproses (pending)
   Nanti akan BERHASIL dikirim (fulfilled)
   atau GAGAL karena stok habis (rejected)"

3 State Promise:
  PENDING    -> Sedang diproses
  FULFILLED  -> Berhasil (resolve)
  REJECTED   -> Gagal (reject)
```

---

### Membuat Promise

```javascript
// Membuat Promise
const myPromise = new Promise((resolve, reject) => {
    // Simulasi operasi async
    let success = true;

    setTimeout(() => {
        if (success) {
            resolve("Data berhasil dimuat!"); // Fulfilled
        } else {
            reject(new Error("Gagal memuat data.")); // Rejected
        }
    }, 1000);
});

// Menggunakan Promise dengan .then() dan .catch()
myPromise
    .then(result => {
        console.log("Sukses:", result); // "Data berhasil dimuat!"
    })
    .catch(error => {
        console.log("Error:", error.message);
    })
    .finally(() => {
        console.log("Selesai! (selalu dijalankan)");
    });
```

---

### Simulasi Fetch dengan Promise

```javascript
// Simulasi fungsi yang return Promise
function fetchUser(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (id <= 0) {
                reject(new Error("ID tidak valid!"));
                return;
            }
            resolve({ id, name: "Andi", email: "andi@mail.com", role: "user" });
        }, 1000);
    });
}

function fetchOrders(userId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve([
                { id: 101, product: "Laptop", price: 15000000 },
                { id: 102, product: "Mouse", price: 350000 }
            ]);
        }, 800);
    });
}

// Menggunakan Promise
fetchUser(1)
    .then(user => {
        console.log("User:", user.name);
        return fetchOrders(user.id); // Return promise baru -> lanjut ke .then berikutnya
    })
    .then(orders => {
        console.log("Orders:", orders.length, "item");
    })
    .catch(error => {
        console.log("Ada error:", error.message);
    });
```

---

### Promise Chaining - Solusi Callback Hell

```javascript
// SEBELUM (Callback Hell):
login(user, pass, (err, user) => {
    getProfile(user.id, (err, profile) => {
        getOrders(profile.id, (err, orders) => {
            // Dalam terus...
        });
    });
});

// SESUDAH (Promise Chaining) - jauh lebih bersih!
login(user, pass)
    .then(user => getProfile(user.id))
    .then(profile => getOrders(profile.id))
    .then(orders => sendNotification(user.email, orders))
    .then(result => console.log("Semua selesai!", result))
    .catch(error => console.log("Error di mana saja:", error.message));
    // .catch() satu untuk semua error di chain!
```

---

### Promise.all, Promise.race, Promise.allSettled

```javascript
const p1 = fetchUser(1);    // Selesai dalam 1 detik
const p2 = fetchUser(2);    // Selesai dalam 0.8 detik
const p3 = fetchUser(3);    // Selesai dalam 1.2 detik

// Promise.all: Tunggu SEMUA selesai (paralel!)
// Jika salah satu reject -> langsung catch
Promise.all([p1, p2, p3])
    .then(([user1, user2, user3]) => {
        console.log("Semua user:", user1.name, user2.name, user3.name);
        // Selesai setelah ~1.2 detik (yang paling lama)
        // vs sequential: 1 + 0.8 + 1.2 = 3 detik!
    })
    .catch(err => console.log("Salah satu gagal:", err.message));

// Promise.race: Ambil yang PERTAMA selesai (winner)
Promise.race([p1, p2, p3])
    .then(winner => {
        console.log("Yang pertama selesai:", winner.name); // user2 (0.8 detik)
    });

// Promise.allSettled: Tunggu SEMUA, tidak peduli sukses/gagal
Promise.allSettled([p1, fetchUser(-1), p3])
    .then(results => {
        results.forEach(result => {
            if (result.status === "fulfilled") {
                console.log("Sukses:", result.value.name);
            } else {
                console.log("Gagal:", result.reason.message);
            }
        });
    });
```

---

### Mini Quiz - Promise

```javascript
// Apa urutan output dari kode berikut?

console.log("A");

Promise.resolve("B")
    .then(val => console.log(val));

console.log("C");

setTimeout(() => console.log("D"), 0);

Promise.resolve("E")
    .then(val => console.log(val));

console.log("F");
```

**Jawaban:** `A, C, F, B, E, D`

**Kenapa?**
- `A, C, F` → synchronous, langsung jalan
- `B, E` → Promise microtask queue, prioritas lebih tinggi dari setTimeout
- `D` → setTimeout masuk macrotask queue, paling belakang

---

## ASYNC / AWAIT

---

### Apa itu Async/Await?

```
ASYNC/AWAIT = Syntactic sugar untuk Promise
             Kode async ditulis seperti sync!

Sebelum (Promise):
  fetchUser(1)
    .then(user => fetchOrders(user.id))
    .then(orders => console.log(orders))
    .catch(err => console.log(err))

Sesudah (Async/Await):
  async function getOrders() {
    const user = await fetchUser(1)       // Tunggu, tapi tidak blocking!
    const orders = await fetchOrders(user.id)
    console.log(orders)
  }

Jauh lebih mudah dibaca!
```

---

### Dasar Async/Await

```javascript
// async function selalu return Promise
async function greet() {
    return "Hello!"; // Otomatis dibungkus Promise
}

greet().then(msg => console.log(msg)); // "Hello!"

// await hanya bisa dipakai di dalam async function
async function fetchData() {
    console.log("Mulai fetch...");

    const user = await fetchUser(1);  // Tunggu sampai Promise resolve
    console.log("User:", user.name);

    const orders = await fetchOrders(user.id); // Tunggu lagi
    console.log("Orders:", orders.length);

    return { user, orders }; // Return juga dibungkus Promise
}

// Panggil async function
fetchData().then(data => {
    console.log("Selesai:", data.user.name);
});
```

---

### Error Handling dengan Try/Catch

```javascript
// Promise: pakai .catch()
fetchUser(1)
    .then(user => fetchOrders(user.id))
    .catch(err => console.log("Error:", err.message));

// Async/Await: pakai try/catch - sama seperti synchronous!
async function loadUserData(id) {
    try {
        const user = await fetchUser(id);
        const orders = await fetchOrders(user.id);

        return { user, orders };
    } catch (error) {
        console.log("Terjadi error:", error.message);
        return null;
    } finally {
        console.log("Loading selesai.");
    }
}

// Contoh dengan multiple error
async function processOrder(userId, productId) {
    try {
        const user = await fetchUser(userId);
        if (!user) throw new Error("User tidak ditemukan!");

        const product = await fetchProduct(productId);
        if (!product.inStock) throw new Error("Stok habis!");

        const order = await createOrder(user.id, product.id);
        return order;

    } catch (error) {
        // Tangkap semua error dalam satu tempat
        console.log(`Order gagal: ${error.message}`);
        throw error; // Re-throw jika perlu
    }
}
```

---

### Sequential vs Parallel dengan Async/Await

```javascript
// SEQUENTIAL: Satu per satu (lambat jika tidak saling bergantung)
async function sequentialFetch() {
    console.time("sequential");

    const user1 = await fetchUser(1);  // Tunggu 1 detik
    const user2 = await fetchUser(2);  // Baru mulai, tunggu lagi 1 detik
    const user3 = await fetchUser(3);  // Baru mulai, tunggu lagi 1 detik

    console.timeEnd("sequential"); // ~3 detik
    return [user1, user2, user3];
}

// PARALLEL: Semua jalan bersamaan (lebih cepat!)
async function parallelFetch() {
    console.time("parallel");

    // Semua Promise dibuat BERSAMAAN
    const [user1, user2, user3] = await Promise.all([
        fetchUser(1),
        fetchUser(2),
        fetchUser(3)
    ]);

    console.timeEnd("parallel"); // ~1 detik (yang paling lama)
    return [user1, user2, user3];
}

// KAPAN SEQUENTIAL, KAPAN PARALLEL?
async function example() {
    // Sequential: hasil satu dibutuhkan untuk request berikutnya
    const user = await fetchUser(1);
    const orders = await fetchOrders(user.id); 
    // Butuh user.id -> harus sequential

    // Parallel: tidak saling bergantung
    const [products, categories] = await Promise.all([
        fetchProducts(),    // Tidak butuh user/orders
        fetchCategories()   // Tidak butuh user/orders
    ]);
}
```

---

### Studi Kasus: API Call Nyata dengan Fetch

```javascript
// fetch() adalah Web API yang return Promise
// Digunakan untuk HTTP requests

async function getWeather(city) {
    try {
        // 1. Kirim request
        const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=-6.2&longitude=106.8&current_weather=true`
        );

        // 2. Cek status HTTP
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        // 3. Parse JSON (juga async!)
        const data = await response.json();

        return data.current_weather;
    } catch (error) {
        // Network error atau parse error
        console.log("Gagal fetch cuaca:", error.message);
        return null;
    }
}

// Pola umum: Fetch dengan loading state
async function loadUsers() {
    let loading = true;

    try {
        const response = await fetch("
            https://jsonplaceholder.typicode.com/users");
        const users = await response.json();

        console.log(`Loaded ${users.length} users`);
        return users;
    } catch (error) {
        console.log("Error:", error.message);
        return [];
    } finally {
        loading = false; // Selalu matikan loading
        console.log("Loading:", loading);
    }
}
```

---

### Async/Await dengan Loops

```javascript
// SALAH: forEach tidak menunggu async callback!
async function wrongWay(ids) {
    ids.forEach(async (id) => {
        const user = await fetchUser(id); // forEach tidak peduli await
        console.log(user.name);
    });
    console.log("Ini muncul SEBELUM users selesai load!"); // Bug!
}

// BENAR 1: for...of loop (sequential)
async function sequentialLoop(ids) {
    for (const id of ids) {
        const user = await fetchUser(id); // Tunggu satu per satu
        console.log(user.name);
    }
    console.log("Semua selesai!");
}

// BENAR 2: Promise.all (parallel)
async function parallelLoop(ids) {
    const users = await Promise.all(ids.map(id => fetchUser(id)));
    users.forEach(user => console.log(user.name));
    console.log("Semua selesai! (lebih cepat)");
}

// Test:
const ids = [1, 2, 3, 4, 5];
sequentialLoop(ids);  // User 1, 2, 3, 4, 5 satu per satu
parallelLoop(ids);    // Semua paralel, muncul hampir bersamaan
```

---

### Perbandingan Callback vs Promise vs Async/Await

```javascript
// SKENARIO: Login -> Ambil profile -> Tampilkan nama

// 1. CALLBACK (lama, callback hell)
login(credentials, (err, user) => {
    if (err) return handleError(err);
    getProfile(user.id, (err, profile) => {
        if (err) return handleError(err);
        console.log("Selamat datang,", profile.name);
    });
});

// 2. PROMISE (lebih baik, tapi masih chain)
login(credentials)
    .then(user => getProfile(user.id))
    .then(profile => console.log("Selamat datang,", profile.name))
    .catch(err => handleError(err));

// 3. ASYNC/AWAIT (terbaik, paling mudah dibaca)
async function showWelcome(credentials) {
    try {
        const user = await login(credentials);
        const profile = await getProfile(user.id);
        console.log("Selamat datang,", profile.name);
    } catch (err) {
        handleError(err);
    }
}
```

---

## Error Handling - Best Practices

---

### Pola Error Handling yang Baik

```javascript
// Pattern 1: Wrapper function untuk handle error
async function safeAsync(asyncFn) {
    try {
        const result = await asyncFn();
        return [null, result]; // [error, data]
    } catch (error) {
        return [error, null];
    }
}

// Penggunaan - tidak perlu try/catch di setiap fungsi!
async function main() {
    const [err, user] = await safeAsync(() => fetchUser(1));
    if (err) return console.log("Gagal ambil user:", err.message);

    const [err2, orders] = await safeAsync(() => fetchOrders(user.id));
    if (err2) return console.log("Gagal ambil orders:", err2.message);

    console.log(`${user.name} punya ${orders.length} order.`);
}

// Pattern 2: Retry logic
async function fetchWithRetry(url, maxRetries = 3) {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            return await response.json();
        } catch (error) {
            console.log(`Attempt ${attempt} gagal: ${error.message}`);
            if (attempt === maxRetries) throw error; 
            // Throw setelah semua retry habis
            await new Promise(r => setTimeout(r, 1000 * attempt)); 
            // Wait sebelum retry
        }
    }
}
```

---

## Rangkuman - Summary

```
CALLBACK
  |-- Fungsi sebagai argumen, dipanggil nanti
  |-- Pattern: callback(error, result)
  |-- Masalah: Callback Hell (deeply nested)
  |-- Cocok untuk: event listeners, simple async

PROMISE
  |-- Object yang merepresentasikan hasil async
  |-- State: pending -> fulfilled / rejected
  |-- .then() untuk sukses, .catch() untuk error
  |-- .finally() selalu dijalankan
  |-- Promise.all()       -> tunggu semua, paralel
  |-- Promise.race()      -> ambil yang pertama
  |-- Promise.allSettled()-> tunggu semua, tidak peduli gagal
  |-- Solusi Callback Hell via chaining

ASYNC/AWAIT
  |-- Syntactic sugar untuk Promise
  |-- async function selalu return Promise
  |-- await = tunggu Promise selesai (non-blocking!)
  |-- try/catch untuk error handling
  |-- Gunakan Promise.all() untuk operasi paralel
  |-- JANGAN await di dalam forEach!

KAPAN PAKAI APA?
  Callback  -> Event listener, setTimeout/setInterval
  Promise   -> Ketika perlu chaining atau kombinasi banyak async
  Async/Await -> Default pilihan, kode lebih bersih dan mudah dibaca
```

---

## Exercise - Practice Time!

```javascript
// Buat mini aplikasi dengan async:

// 1. Buat fungsi simulateDelay(ms)
//    -> Return Promise yang resolve setelah ms milidetik

// 2. Buat fungsi fetchUserData(id)
//    -> Simulasi fetch: delay 500ms, return { id, name, email }
//    -> Jika id <= 0, reject dengan Error("ID tidak valid")

// 3. Buat async function loadDashboard(userId)
//    -> Ambil user dengan fetchUserData(userId)
//    -> Secara paralel, ambil:
//       - fetchUserPosts(userId)   -> return array posts
//       - fetchUserFriends(userId) -> return array friends
//    -> Return { user, posts, friends }
//    -> Handle error dengan try/catch

// Bonus:
// 4. Buat fungsi fetchWithTimeout(promise, timeoutMs)
//    -> Jika promise tidak selesai dalam timeoutMs, reject dengan "Timeout!"
//    -> Hint: gunakan Promise.race()
```

---

## Agenda Kita Hari Ini (Completed)

- Intro: Sync vs Async & Event Loop (15 menit) ✓
- Callback (25 menit) ✓
- Promise (30 menit) ✓
- Async / Await (30 menit) ✓
- Error Handling di Async Code (15 menit) ✓
- Praktik & Exercise (15 menit) ✓

---

## Ada Pertanyaan?

---

## Terima Kasih.
