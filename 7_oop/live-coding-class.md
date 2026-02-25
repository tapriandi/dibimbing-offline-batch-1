# Live Coding Class
Batch 1 | Bootcamp Full Stack Web Developer

---

## Agenda Kita Hari Ini

- Warm-up: Class Basics (20 menit)
- Core: Encapsulation (30 menit)
- Core: Inheritance & Polymorphism (35 menit)
- Advanced: Real-World OOP Systems (35 menit)
- Challenge: Mini Project (25 menit)
- Review & Wrap-up (5 menit)

---

## Warm-up: Class Basic

---

### SOAL 1: Counter Class

**Easy | 5 menit**

```javascript
// Buat class Counter dengan:
// - Property: count (default 0)
// - Method: increment() -> count + 1
// - Method: decrement() -> count - 1 (minimum 0)
// - Method: reset() -> count = 0
// - Getter: value -> return current count
// - Static: createFrom(number) -> return Counter baru dengan count = number

class Counter {
    // Code here
}

// Test:
let c = new Counter();
c.increment();
c.increment();
c.increment();
console.log(c.value); // 3

c.decrement();
console.log(c.value); // 2

c.reset();
console.log(c.value); // 0

c.decrement();
console.log(c.value); // 0 (tidak boleh negatif)

let c2 = Counter.createFrom(10);
console.log(c2.value); // 10
```

---

### SOAL 2: Temperature Converter

**Easy | 5 menit**

```javascript
// Buat class Temperature dengan:
// - Constructor menerima (value, unit) -> unit: "C", "F", "K"
// - Getter: celsius -> return nilai dalam Celsius
// - Getter: fahrenheit -> return nilai dalam Fahrenheit
// - Getter: kelvin -> return nilai dalam Kelvin
// - Method: toString() -> "25°C" / "77°F" / "298.15K"
//
// Rumus:
// C -> F: (C * 9/5) + 32
// C -> K: C + 273.15
// F -> C: (F - 32) * 5/9
// K -> C: K - 273.15

class Temperature {
    // Code here
}

// Test:
let t1 = new Temperature(100, "C");
console.log(t1.celsius);      // 100
console.log(t1.fahrenheit);   // 212
console.log(t1.kelvin);       // 373.15
console.log(t1.toString());   // "100°C"

let t2 = new Temperature(32, "F");
console.log(t2.celsius);      // 0
console.log(t2.toString());   // "32°F"

let t3 = new Temperature(0, "K");
console.log(t3.celsius);      // -273.15
```

---

### SOAL 3: Playlist Class

**Easy | 5 menit**

```javascript
// Buat class Playlist dengan:
// - Properties: name, songs (array)
// - Method: addSong(title, artist, duration) -> duration dalam detik
// - Method: removeSong(title)
// - Getter: totalDuration -> return "MM:SS" format
// - Getter: songCount
// - Method: shuffle() -> return array songs acak (tanpa ubah original)

class Playlist {
    // Code here
}

// Test:
let pl = new Playlist("Road Trip");
pl.addSong("Bohemian Rhapsody", "Queen", 354);
pl.addSong("Hotel California", "Eagles", 391);
pl.addSong("Stairway to Heaven", "Led Zeppelin", 482);

console.log(pl.songCount);      // 3
console.log(pl.totalDuration);  // "20:27"

pl.removeSong("Hotel California");
console.log(pl.songCount);      // 2

console.log(pl.shuffle());      // Random order
```

---

### SOAL 4: Validator Class

**Medium | 5 menit**

```javascript
// Buat class Validator dengan static methods:
// - static isEmail(str) -> true jika format email valid (sederhana: ada @ dan .)
// - static isPhone(str) -> true jika format phone ID (08xxx, 10-13 digit)
// - static isStrongPassword(str) -> true jika min 8 char, punya huruf besar, kecil, angka
// - static sanitize(str) -> trim + hapus tag HTML sederhana

class Validator {
    // Code here
}

// Test:
console.log(Validator.isEmail("andi@mail.com"));      // true
console.log(Validator.isEmail("invalid"));            // false

console.log(Validator.isPhone("081234567890"));       // true
console.log(Validator.isPhone("12345"));              // false

console.log(Validator.isStrongPassword("Abc12345"));  // true
console.log(Validator.isStrongPassword("abc123"));    // false

console.log(Validator.sanitize("  <b>Hello</b>  ")); // "Hello"
```

---

## CORE — ENCAPSULATION

---

### SOAL 5: Inventory Item

**Medium | 7 menit**

```javascript
// Buat class InventoryItem dengan encapsulation:
// - Private: #price, #quantity, #minStock
// - Constructor: (name, price, quantity, minStock = 5)
// - Method: restock(qty) -> tambah quantity
// - Method: sell(qty) -> kurangi quantity (validasi stok cukup)
// - Getter: price -> return formatted price
// - Setter: price -> validasi tidak negatif & tidak naik > 50% sekaligus
// - Getter: isLowStock -> true jika quantity <= minStock
// - Getter: totalValue -> price * quantity

class InventoryItem {
    // Code here
}

// Test:
let item = new InventoryItem("Keyboard", 500000, 20);

item.sell(3);
console.log(item.totalValue);   // 8500000 (17 * 500000)
console.log(item.isLowStock);   // false

item.sell(15);                  // "Stok tidak cukup!" (hanya ada 17)

item.price = 600000;            // OK (naik 20%)
item.price = 1500000;           // "Kenaikan harga melebihi 50%!"
item.price = -1000;             // "Harga tidak boleh negatif!"

item.restock(10);
console.log(item.isLowStock);   // false
```

---

### SOAL 6: User Authentication System

**Medium | 8 menit**

```javascript
// Buat class AuthSystem dengan full encapsulation:
// - Private: #users (Map), #currentUser, #maxAttempts = 3
// - Method: register(username, password, role = "user")
//   -> Validasi: username unik, password min 6 char
// - Method: login(username, password)
//   -> Validasi: user exists, password match, not locked
//   -> Track failed attempts, lock after maxAttempts
// - Method: logout()
// - Getter: isLoggedIn -> boolean
// - Getter: currentUser -> return { username, role } atau null
// - Method: hasPermission(action) -> "admin" bisa semua, "user" hanya "read"

class AuthSystem {
    // Code here
}

// Test:
let auth = new AuthSystem();
auth.register("admin", "Admin123", "admin");
auth.register("andi", "Pass123");
auth.register("andi", "Pass456"); // "Username sudah terdaftar!"

auth.login("andi", "wrong");    // "Password salah! Sisa: 2"
auth.login("andi", "wrong");    // "Password salah! Sisa: 1"
auth.login("andi", "wrong");    // "Password salah! Sisa: 0"
auth.login("andi", "Pass123");  // "Akun terkunci!"

auth.login("admin", "Admin123"); // "Welcome, admin!"
console.log(auth.isLoggedIn);    // true
console.log(auth.currentUser);   // { username: "admin", role: "admin" }
console.log(auth.hasPermission("delete")); // true (admin)

auth.logout();
auth.login("andi", "Pass123");   // Masih terkunci
```

---

### SOAL 7: Score Tracker

**Medium | 7 menit**

```javascript
// Buat class ScoreTracker untuk tracking nilai siswa:
// - Private: #scores (Map: name -> array of scores)
// - Method: addScore(name, score) -> validasi 0-100
// - Method: getAverage(name) -> rata-rata siswa
// - Method: getHighest(name) -> nilai tertinggi siswa
// - Getter: leaderboard -> return array sorted by average (desc)
//   Format: [{ name, average, totalScores }, ...]
// - Getter: classAverage -> rata-rata seluruh kelas
// - Static: gradeFromScore(score) -> "A"/"B"/"C"/"D"/"E"

class ScoreTracker {
    // Code here
}

// Test:
let tracker = new ScoreTracker();
tracker.addScore("Andi", 85);
tracker.addScore("Andi", 90);
tracker.addScore("Budi", 75);
tracker.addScore("Budi", 80);
tracker.addScore("Citra", 95);
tracker.addScore("Citra", 88);

console.log(tracker.getAverage("Andi"));   // 87.5
console.log(tracker.getHighest("Citra"));  // 95
console.log(tracker.leaderboard);
// [{ name: "Citra", average: 91.5, ... }, { name: "Andi", ... }, { name: "Budi", ... }]
console.log(tracker.classAverage);        // 85.5
console.log(ScoreTracker.gradeFromScore(87)); // "A"
```

---

## INHERITANCE & POLYMORPHISM

---

### SOAL 8: Media Player Hierarchy

**Medium | 8 menit**

```javascript
// Buat hierarchy:
//   Media (parent)
//   |-- Song
//   |-- Podcast
//   |-- Audiobook
//
// Media: title, duration (detik), isPlaying
//   - play(), pause(), stop()
//   - Getter: formattedDuration -> "MM:SS"
//   - Method: info() -> override di child
//
// Song: artist, album
//   - Override info()
//
// Podcast: host, episode
//   - Override info()
//   - Method: skipIntro(seconds = 30) -> skip 30 detik
//
// Audiobook: author, chapter, totalChapters
//   - Override info()
//   - Method: nextChapter()

// Test:
let song = new Song("Bohemian Rhapsody", 354, "Queen", "A Night at the Opera");
let pod = new Podcast("Tech Talk", 1800, "Andi", 42);
let book = new Audiobook("Clean Code", 28800, "Robert Martin", 1, 17);

let media = [song, pod, book];
media.forEach(m => {
    m.play();
    console.log(m.info());
});
```

---

### SOAL 9: Payment System (Polymorphism)

**Medium | 8 menit**

```javascript
// Buat payment system:
//   Payment (parent)
//   |-- CashPayment
//   |-- CardPayment
//   |-- QRISPayment
//
// Payment: amount, status = "pending"
//   - process() -> abstract, throw Error
//   - Getter: receipt -> override per child
//   - Method: refund() -> override per child
//
// CashPayment: receivedAmount
//   - process(): validasi cukup, hitung kembalian
//   - Getter: change -> kembalian
//
// CardPayment: cardNumber, bank
//   - process(): mask card number, simulate
//   - refund(): refund ke card
//
// QRISPayment: merchantId
//   - process(): generate QR reference
//   - refund(): refund ke ewallet
//
// Lalu buat fungsi processAllPayments(payments) yang:
// - Loop semua payment
// - Panggil process() -> polymorphism!
// - Print receipt masing-masing

// Test:
let payments = [
    new CashPayment(75000, 100000),
    new CardPayment(250000, "4111222233334444", "BCA"),
    new QRISPayment(50000, "MERCHANT001")
];

processAllPayments(payments);
```

---

### SOAL 10: Notification System (Polymorphism)

**Medium | 7 menit**

```javascript
// Buat notification system:
//   Notification (parent)
//   |-- EmailNotification
//   |-- SMSNotification
//   |-- PushNotification
//
// Notification: message, recipient, sentAt = null
//   - send() -> abstract
//   - Getter: status -> "sent" / "pending"
//   - Method: toString()
//
// EmailNotification: subject, cc (array)
// SMSNotification: phoneNumber, maxLength = 160
//   -> Jika message > 160, potong dan tambah "..."
// PushNotification: appName, icon
//
// Buat class NotificationManager:
//   - #queue (array)
//   - addToQueue(notification)
//   - sendAll() -> loop dan panggil send() -> polymorphism
//   - Getter: pendingCount

// Test:
let mgr = new NotificationManager();
mgr.addToQueue(new EmailNotification("Pesanan dikirim", "andi@mail.com", "Order #123", ["cs@shop.com"]));
mgr.addToQueue(new SMSNotification("Kode OTP: 123456", "081234567890"));
mgr.addToQueue(new PushNotification("Flash sale dimulai!", "user_001", "ShopApp", "bell-icon"));

mgr.sendAll();
console.log(mgr.pendingCount); // 0
```

---

## ADVANCED — REAL-WORLD SYSTEMS

---

### SOAL 11: E-Commerce Product System

**Hard | 12 menit**

```javascript
// Buat system produk e-commerce lengkap:
//
// class Product (parent)
//   - #price, #discount = 0
//   - Properties: id, name, category
//   - Method: applyDiscount(percent) -> max 50%
//   - Getter: finalPrice -> price setelah discount
//   - Method: info() -> polymorphism
//
// class DigitalProduct extends Product
//   - Extra: fileSize (MB), format, downloadLink
//   - Override info(): include file info
//   - Method: generateDownloadLink()
//
// class PhysicalProduct extends Product
//   - Extra: weight (kg), dimensions {l, w, h}
//   - Private: #shippingCost
//   - Method: calculateShipping(distance) -> weight * distance * 500
//   - Getter: totalPrice -> finalPrice + shippingCost
//   - Override info(): include weight & shipping
//
// class BundleProduct extends Product
//   - Extra: #products (array of Product)
//   - Method: addProduct(product)
//   - Override finalPrice -> sum of all product finalPrices * (1 - bundleDiscount)
//   - Getter: productCount
//   - Override info(): list all products
//
// Polymorphism test:
// let products = [digital, physical, bundle];
// products.forEach(p => console.log(p.info()));
//
// Test all classes and polymorphism
```

---

### SOAL 12: Task Management System

**Hard | 12 menit**

```javascript
// Buat mini project management tool:
//
// class Task
//   - Properties: id, title, description, status ("todo"/"in-progress"/"done"), priority (1-5)
//   - Method: start() -> status = "in-progress"
//   - Method: complete() -> status = "done"
//   - Getter: isOverdue -> check deadline
//
// class Bug extends Task
//   - Extra: severity ("low"/"medium"/"high"/"critical"), reportedBy
//   - Override priority: critical = 5, high = 4, medium = 3, low = 2
//
// class Feature extends Task
//   - Extra: storyPoints, sprint
//
// class TaskBoard
//   - Private: #tasks (Map: id -> task)
//   - Method: addTask(task)
//   - Method: moveTask(id, newStatus)
//   - Getter: todoTasks, inProgressTasks, doneTasks
//   - Getter: summary -> { todo: count, inProgress: count, done: count }
//   - Method: getByPriority() -> sorted by priority desc
//   - Method: getBugs() -> only Bug instances (instanceof)
//   - Method: getFeatures() -> only Feature instances

// Test:
let board = new TaskBoard();
board.addTask(new Bug(1, "Login gagal", "User tidak bisa login", "critical", "QA Team"));
board.addTask(new Feature(2, "Dark Mode", "Tambah dark mode", 5, "Sprint 3"));
board.addTask(new Bug(3, "Typo di footer", "Ada typo", "low", "User"));
board.addTask(new Feature(4, "Export PDF", "Export laporan ke PDF", 8, "Sprint 4"));

board.moveTask(1, "in-progress");
board.moveTask(3, "done");

console.log(board.summary);
console.log(board.getBugs());
console.log(board.getByPriority());
```

---

## Ada Pertanyaan?

---

## Terima Kasih.
