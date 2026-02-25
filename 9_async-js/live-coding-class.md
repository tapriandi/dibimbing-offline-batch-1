# Live Coding Class
Batch 1 | Bootcamp Full Stack Web Developer

---

## Agenda Kita Hari Ini

- Warm-up: Callback & Promise Basics (20 menit)
- Core: Promise Chaining & Kombinasi (30 menit)
- Core: Async/Await & Error Handling (35 menit)
- Advanced: Real-World Async Systems (35 menit)
- Challenge: Mini Project (25 menit)
- Review & Wrap-up (5 menit)

---

## Warm-up: Callback & Promise Basics

---

### SOAL 1: Callback Sederhana

**Easy | 5 menit**

```javascript
// 1. Buat fungsi delay(ms, callback)
//    -> Panggil callback setelah ms milidetik
//
// 2. Buat fungsi withLoading(message, task, callback)
//    -> console.log("[Loading] " + message)
//    -> Jalankan task() (fungsi biasa, synchronous)
//    -> console.log("[Done] " + message)
//    -> Panggil callback(null, result) dengan hasil task()
//
// 3. Buat fungsi repeatCallback(times, interval, callback)
//    -> Panggil callback sebanyak `times` kali
//    -> Setiap pemanggilan berjarak `interval` milidetik
//    -> Callback menerima (callNumber) -> nomor urutan (1, 2, 3, ...)

function delay(ms, callback) {
    // Code here
}

function withLoading(message, task, callback) {
    // Code here
}

function repeatCallback(times, interval, callback) {
    // Code here
}

// Test:
delay(500, () => console.log("500ms berlalu!"));

withLoading(
    "Menghitung...",
    () => 42 * 2,
    (err, result) => console.log("Hasil:", result) // "Hasil: 84"
);

repeatCallback(3, 300, (n) => console.log(`Panggilan ke-${n}`));
// "Panggilan ke-1" (setelah 300ms)
// "Panggilan ke-2" (setelah 600ms)
// "Panggilan ke-3" (setelah 900ms)
```

---

### SOAL 2: Membuat Promise

**Easy | 5 menit**

```javascript
// Buat 3 fungsi yang return Promise:
//
// 1. wait(ms)
//    -> Resolve setelah ms milidetik (tidak return value)
//
// 2. randomSuccess(successRate)
//    -> successRate: angka 0-1 (0.8 = 80% kemungkinan sukses)
//    -> Resolve dengan "success!" atau reject dengan Error("failed!")
//    -> Gunakan Math.random()
//
// 3. fetchMock(endpoint)
//    -> Simulasi HTTP request, delay 300ms
//    -> Jika endpoint === "/users" -> resolve array of 3 users
//    -> Jika endpoint === "/products" -> resolve array of 2 products
//    -> Selain itu -> reject Error("404 Not Found")

function wait(ms) {
    // Code here
}

function randomSuccess(successRate) {
    // Code here
}

function fetchMock(endpoint) {
    // Code here
}

// Test:
wait(500).then(() => console.log("500ms berlalu!"));

randomSuccess(0.7)
    .then(msg => console.log("Sukses:", msg))
    .catch(err => console.log("Gagal:", err.message));

fetchMock("/users")
    .then(users => console.log("Users:", users.length))     // 3
    .catch(err => console.log("Error:", err.message));

fetchMock("/unknown")
    .then(data => console.log("Data:", data))
    .catch(err => console.log("Error:", err.message));      // "404 Not Found"
```

---

### SOAL 3: Promise .then() & .catch()

**Easy | 5 menit**

```javascript
// Diberikan fungsi helper berikut:
function getUser(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (id === 0) return reject(new Error("User tidak ditemukan"));
            resolve({ id, name: `User_${id}`, score: id * 10 });
        }, 200);
    });
}

// Gunakan .then() dan .catch() untuk:
//
// 1. Ambil user id=1, print nama dan score-nya
//
// 2. Ambil user id=0, tangkap error dan print pesannya
//
// 3. Ambil user id=5, transformasikan hasilnya:
//    -> Jika score >= 30: tambahkan badge "🏆 Top Performer"
//    -> Return object baru: { ...user, badge }
//    -> Print nama + badge
//
// 4. Gunakan .finally() untuk print "Request selesai"
//    setelah request apapun (sukses atau gagal)

// Test 1:
getUser(1)
    // .then(...)

// Test 2:
getUser(0)
    // .catch(...)

// Test 3:
getUser(5)
    // .then(user => transformasi...)
    // .then(result => print...)

// Test 4:
getUser(3)
    // .then(...)
    // .catch(...)
    // .finally(...)
```

---

### SOAL 4: Predict the Output

**Medium | 5 menit**

```javascript
// Apa urutan output dari kode berikut?
// Tulis jawaban sebelum run!

console.log("1");

setTimeout(() => console.log("2"), 0);

Promise.resolve()
    .then(() => console.log("3"))
    .then(() => console.log("4"));

console.log("5");

setTimeout(() => console.log("6"), 100);

Promise.resolve()
    .then(() => {
        console.log("7");
        return Promise.resolve();
    })
    .then(() => console.log("8"));

console.log("9");

// Jawaban: ???
// Jelaskan kenapa!
```

---

## CORE — PROMISE CHAINING & KOMBINASI

---

### SOAL 5: Promise Chaining

**Medium | 7 menit**

```javascript
// Helper functions (sudah diberikan, jangan diubah):
function authenticate(username, password) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (username === "admin" && password === "1234") {
                resolve({ userId: 1, token: "abc123" });
            } else {
                reject(new Error("Username atau password salah"));
            }
        }, 300);
    });
}

function getUserProfile(userId) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({ id: userId, name: "Admin", role: "admin", credits: 500 });
        }, 200);
    });
}

function getPermissions(role) {
    return new Promise(resolve => {
        setTimeout(() => {
            const perms = {
                admin: ["read", "write", "delete"],
                user: ["read"]
            };
            resolve(perms[role] || []);
        }, 150);
    });
}

// Buat fungsi loginFlow(username, password) menggunakan Promise chaining:
// 1. authenticate(username, password)
// 2. Dari hasil auth, ambil getUserProfile(userId)
// 3. Dari profile, ambil getPermissions(role)
// 4. Return object: { user: profile, permissions, token }
// 5. Handle semua error di .catch()

function loginFlow(username, password) {
    // Code here - gunakan .then() chaining
}

// Test:
loginFlow("admin", "1234")
    .then(result => {
        console.log("Login sukses!");
        console.log("User:", result.user.name);
        console.log("Permissions:", result.permissions);
    })
    .catch(err => console.log("Login gagal:", err.message));

loginFlow("hacker", "wrong")
    .then(result => console.log("Ini tidak akan muncul"))
    .catch(err => console.log("Error (expected):", err.message));
```

---

### SOAL 6: Promise.all & Promise.allSettled

**Medium | 7 menit**

```javascript
// Helper (sudah diberikan):
function fetchProduct(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (id === 99) return reject(new Error(`Product ${id} tidak ada`));
            resolve({ id, name: `Product_${id}`, price: id * 10000, stock: id * 5 });
        }, Math.random() * 500 + 100);
    });
}

// 1. Buat fungsi fetchCart(productIds)
//    -> Menggunakan Promise.all
//    -> Return semua products sekaligus (paralel!)
//    -> Jika SALAH SATU gagal, seluruh cart gagal

function fetchCart(productIds) {
    // Code here
}

// 2. Buat fungsi fetchCartSafe(productIds)
//    -> Menggunakan Promise.allSettled
//    -> Return: { success: [...products], failed: [...ids] }
//    -> Tidak gagal walau ada produk yang error

function fetchCartSafe(productIds) {
    // Code here - return Promise
}

// 3. Buat fungsi fetchFastest(productIds)
//    -> Menggunakan Promise.race
//    -> Return produk pertama yang selesai di-fetch

function fetchFastest(productIds) {
    // Code here
}

// Test:
fetchCart([1, 2, 3])
    .then(products => console.log("Cart:", products.map(p => p.name)));

fetchCart([1, 99, 3])  // id 99 akan gagal
    .catch(err => console.log("Cart gagal (expected):", err.message));

fetchCartSafe([1, 99, 3])
    .then(result => {
        console.log("Berhasil:", result.success.map(p => p.name));
        console.log("Gagal:", result.failed);
    });

fetchFastest([5, 10, 15])
    .then(p => console.log("Tercepat:", p.name));
```

---

### SOAL 7: Chaining + Transformasi Data

**Medium | 7 menit**

```javascript
// Simulasi: Ambil data transaksi, enrichment dengan data produk & user

function getTransactions(userId) {
    return new Promise(resolve => {
        setTimeout(() => resolve([
            { id: 1, productId: 10, qty: 2 },
            { id: 2, productId: 20, qty: 1 },
            { id: 3, productId: 10, qty: 3 }
        ]), 300);
    });
}

function getProductDetails(productId) {
    return new Promise(resolve => {
        setTimeout(() => resolve({
            id: productId,
            name: `Product ${productId}`,
            price: productId * 5000
        }), 200);
    });
}

// Buat async function enrichTransactions(userId):
// 1. Ambil semua transaksi dengan getTransactions(userId)
// 2. Untuk tiap transaksi, ambil detail produknya (paralel!)
//    Hint: Promise.all + map
// 3. Gabungkan: setiap transaksi tambahkan info produk + total harga
//    Format: { ...transaction, product: {...}, total: price * qty }
// 4. Return array transaksi yang sudah di-enrich

// Gunakan ASYNC/AWAIT

async function enrichTransactions(userId) {
    // Code here
}

// Test:
enrichTransactions(1).then(transactions => {
    transactions.forEach(t => {
        console.log(`Transaksi #${t.id}: ${t.product.name} x${t.qty} = Rp${t.total.toLocaleString("id-ID")}`);
    });
});
// Transaksi #1: Product 10 x2 = Rp100.000
// Transaksi #2: Product 20 x1 = Rp100.000
// Transaksi #3: Product 10 x3 = Rp150.000
```

---

## CORE — ASYNC/AWAIT & ERROR HANDLING

---

### SOAL 8: Async/Await Dasar

**Medium | 7 menit**

```javascript
// Helper (sudah diberikan):
function simulateFetch(data, delay = 500, shouldFail = false) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldFail) reject(new Error("Network Error"));
            else resolve(data);
        }, delay);
    });
}

// Tulis ulang semua ini menggunakan ASYNC/AWAIT + TRY/CATCH:

// 1. Versi Promise (DIBERIKAN - tulis ulang jadi async/await):
function getDataPromise() {
    return simulateFetch({ id: 1, value: "hello" })
        .then(data => {
            console.log("Data:", data);
            return simulateFetch({ doubled: data.value + data.value });
        })
        .then(result => {
            console.log("Doubled:", result);
            return result;
        })
        .catch(err => console.log("Error:", err.message));
}

// Tulis versi async/await:
async function getDataAsync() {
    // Code here
}

// 2. Versi Promise (DIBERIKAN - tulis ulang):
function loadUserAndPosts(userId) {
    let savedUser;
    return simulateFetch({ id: userId, name: "Andi" })
        .then(user => {
            savedUser = user;
            return simulateFetch([`Post 1 by ${user.name}`, `Post 2 by ${user.name}`]);
        })
        .then(posts => ({ user: savedUser, posts }))
        .catch(err => {
            console.log("Error:", err.message);
            return null;
        });
}

// Tulis versi async/await:
async function loadUserAndPostsAsync(userId) {
    // Code here
}

// Test:
getDataAsync();
loadUserAndPostsAsync(1).then(result => {
    if (result) console.log(`${result.user.name}: ${result.posts.length} posts`);
});
```

---

### SOAL 9: Error Handling Lanjutan

**Medium | 8 menit**

```javascript
// Buat class ApiService dengan async methods:
//
// class ApiService
//   - constructor(baseUrl, timeout = 3000)
//   - Private: #baseUrl, #timeout
//
//   - async get(endpoint)
//     -> Simulasi fetch dengan delay 200-800ms
//     -> Jika endpoint mengandung "error" -> reject Error("Server Error 500")
//     -> Jika endpoint mengandung "slow" -> delay 5000ms (pasti timeout)
//     -> Selain itu -> resolve mock data
//     -> Terapkan timeout dari constructor
//
//   - async getWithRetry(endpoint, maxRetries = 3)
//     -> Coba fetch, jika gagal retry sampai maxRetries kali
//     -> Delay antar retry: 500ms * attempt (exponential backoff sederhana)
//     -> Log setiap attempt: "Attempt 1/3..."
//     -> Jika semua retry habis -> throw error terakhir
//
//   - async getMultiple(endpoints)
//     -> Fetch semua endpoints secara paralel
//     -> Return: { success: [...results], errors: [...{endpoint, message}] }
//     -> Tidak throw walau ada yang gagal

class ApiService {
    // Code here
}

// Test:
const api = new ApiService("https://api.example.com");

// Normal request
api.get("/users")
    .then(data => console.log("Users:", data))
    .catch(err => console.log("Error:", err.message));

// Error endpoint
api.get("/error/users")
    .catch(err => console.log("Expected error:", err.message));

// Timeout
api.get("/slow/data")
    .catch(err => console.log("Expected timeout:", err.message));

// Retry
api.getWithRetry("/unstable/endpoint", 3)
    .then(data => console.log("After retry:", data))
    .catch(err => console.log("Semua retry gagal:", err.message));

// Multiple
api.getMultiple(["/users", "/error/posts", "/products"])
    .then(result => {
        console.log("Success:", result.success.length);
        console.log("Errors:", result.errors.map(e => e.endpoint));
    });
```

---

### SOAL 10: Async Loop Pattern

**Medium | 7 menit**

```javascript
// Helper:
function processItem(item) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (item < 0) return reject(new Error(`Item ${item} invalid`));
            resolve(item * 2);
        }, 100 + Math.random() * 200);
    });
}

// 1. processSequential(items)
//    -> Proses items SATU PER SATU (sequential)
//    -> Kumpulkan semua hasil di array
//    -> Jika ada yang gagal, skip dan lanjutkan (jangan throw)
//    -> Return: { results: [...], errors: [...] }
//    -> JANGAN gunakan forEach untuk async!

async function processSequential(items) {
    // Code here - gunakan for...of
}

// 2. processParallel(items)
//    -> Proses semua BERSAMAAN (paralel)
//    -> Return: { results: [...], errors: [...] }
//    -> Hint: Promise.allSettled

async function processParallel(items) {
    // Code here - gunakan Promise.allSettled
}

// 3. processBatch(items, batchSize)
//    -> Proses items dalam batch/kelompok
//    -> Dalam 1 batch: paralel
//    -> Antar batch: sequential (tunggu batch sebelumnya selesai)
//    -> Return: semua hasil dari semua batch (flat array)

async function processBatch(items, batchSize) {
    // Code here
}

// Test:
const items = [1, 2, -1, 4, -2, 6];

processSequential(items).then(r => {
    console.log("Sequential results:", r.results);
    console.log("Sequential errors:", r.errors.length);
});

processParallel(items).then(r => {
    console.log("Parallel results:", r.results);
    console.log("Parallel errors:", r.errors.length);
});

processBatch([1, 2, 3, 4, 5, 6], 2).then(results => {
    console.log("Batch results:", results); // [2, 4, 6, 8, 10, 12]
});
```

---

## ADVANCED — REAL-WORLD ASYNC SYSTEMS

---

### SOAL 11: HTTP Client dengan Fetch API
**Hard | 12 menit**

```javascript
// Buat class HttpClient yang wrap fetch() dengan fitur lengkap:
//
// class HttpClient
//   - constructor(baseUrl, defaultHeaders = {})
//   - #baseUrl, #defaultHeaders
//
//   - async get(path, params = {})
//     -> Build URL dengan query params: /users?page=1&limit=10
//     -> Fetch dan return parsed JSON
//     -> Throw jika response.ok === false
//
//   - async post(path, body)
//     -> POST request dengan Content-Type: application/json
//     -> Return parsed JSON
//
//   - async put(path, body)
//     -> PUT request
//
//   - async delete(path)
//     -> DELETE request
//
//   - #handleResponse(response) [private]
//     -> Cek response.ok, jika false throw Error dengan status code
//     -> Parse dan return JSON
//
//   - async withAuth(token)
//     -> Return HttpClient baru dengan Authorization: Bearer {token}
//
// Gunakan API nyata: https://jsonplaceholder.typicode.com

class HttpClient {
    // Code here
}

// Test (gunakan jsonplaceholder):
const client = new HttpClient("https://jsonplaceholder.typicode.com");

async function demo() {
    // GET semua users
    const users = await client.get("/users");
    console.log("Users:", users.length);

    // GET dengan params
    const posts = await client.get("/posts", { userId: 1 });
    console.log("Posts by user 1:", posts.length);

    // POST - buat todo baru
    const newTodo = await client.post("/todos", {
        title: "Belajar async/await",
        completed: false,
        userId: 1
    });
    console.log("New todo:", newTodo);

    // Error handling
    try {
        await client.get("/invalid-endpoint-404");
    } catch (err) {
        console.log("Expected error:", err.message);
    }
}

demo();
```

---

### SOAL 12: Async State Manager
**Hard | 12 menit**

```javascript
// Buat class AsyncStateManager untuk manage async state di aplikasi:
//
// class AsyncStateManager
//   - constructor()
//   - #state = {} (private)
//   - #listeners = Map (private) -> key: stateKey, value: array of callbacks
//   - #loading = Set (private) -> kunci yang sedang di-load
//
//   - async fetch(key, asyncFn, options = {})
//     -> options: { cache: true/false, ttl: ms (time-to-live) }
//     -> Jika cache: true dan data ada & belum expired -> return dari cache
//     -> Set loading[key] = true saat proses
//     -> Jalankan asyncFn()
//     -> Simpan ke #state dengan timestamp
//     -> Set loading[key] = false
//     -> Notify semua listener untuk key ini
//     -> Return data
//
//   - get(key) -> return #state[key]?.data atau null
//
//   - isLoading(key) -> return boolean
//
//   - subscribe(key, callback)
//     -> Daftarkan callback yang dipanggil saat state[key] berubah
//     -> Return fungsi unsubscribe
//
//   - invalidate(key)
//     -> Hapus cache untuk key
//
//   - async prefetch(fetchMap)
//     -> fetchMap = { key: asyncFn, ... }
//     -> Fetch semua secara paralel
//     -> Return Map { key: data }

class AsyncStateManager {
    // Code here
}

// Helper simulasi:
const delay = ms => new Promise(r => setTimeout(r, ms));
const fakeApi = {
    getUsers: () => delay(500).then(() => [{ id: 1, name: "Andi" }, { id: 2, name: "Budi" }]),
    getPosts: () => delay(300).then(() => [{ id: 1, title: "Post 1" }]),
    getConfig: () => delay(100).then(() => ({ theme: "dark", lang: "id" }))
};

// Test:
async function testStateManager() {
    const manager = new AsyncStateManager();

    // Subscribe sebelum fetch
    const unsub = manager.subscribe("users", (data) => {
        console.log("Users updated:", data.length);
    });

    // Fetch data (dengan cache)
    console.log("Loading users:", manager.isLoading("users")); // false
    const users = await manager.fetch("users", fakeApi.getUsers, { cache: true, ttl: 5000 });
    console.log("Users fetched:", users.length);

    // Fetch lagi -> dari cache
    const cached = await manager.fetch("users", fakeApi.getUsers, { cache: true, ttl: 5000 });
    console.log("From cache, listener fired?"); // Tidak (sama data)

    // Prefetch paralel
    const allData = await manager.prefetch({
        posts: fakeApi.getPosts,
        config: fakeApi.getConfig
    });
    console.log("Posts:", allData.get("posts").length);
    console.log("Config:", allData.get("config"));

    // Unsubscribe
    unsub();
    await manager.fetch("users", fakeApi.getUsers, { cache: false });
    // Listener tidak dipanggil lagi
}

testStateManager();
```

---

## Ada Pertanyaan?

---

## Terima Kasih.
