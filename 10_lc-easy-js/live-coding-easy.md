# Live Coding Test — Easy JavaScript
Batch 1 | Bootcamp Full Stack Web Developer

---

## Petunjuk

- Waktu: 150 menit
- Kerjakan soal secara individual
- Boleh menggunakan dokumentasi (MDN, dll.) tapi tidak boleh tanya sesama peserta
- Setiap soal memiliki **test case** yang harus lolos
- Submit via Codework sebelum waktu habis

---

## BAGIAN 1 — String & Number (Soal 1–5)

---

### SOAL 1: Balik Kata
**Easy | 8 menit**

```javascript
// Buat fungsi reverseWords(sentence)
// -> Balik urutan KATA (bukan karakter) dalam kalimat
// -> Bersihkan spasi berlebih
// -> Pertahankan kapitalisasi asli

function reverseWords(sentence) {
    // Code here
}

// Test:
console.log(reverseWords("Hello World"));           // "World Hello"
console.log(reverseWords("Saya suka JavaScript"));  // "JavaScript suka Saya"
console.log(reverseWords("  banyak   spasi  "));    // "spasi banyak"
console.log(reverseWords("satu"));                  // "satu"
```

---

### SOAL 2: Cek Palindrome
**Easy | 8 menit**

```javascript
// Buat fungsi isPalindrome(str)
// -> Return true jika str adalah palindrome (sama dibaca dari depan & belakang)
// -> Case-insensitive
// -> Abaikan karakter non-alphanumeric (spasi, tanda baca, dll.)

function isPalindrome(str) {
    // Code here
}

// Test:
console.log(isPalindrome("racecar"));           // true
console.log(isPalindrome("A man a plan a canal Panama")); // true
console.log(isPalindrome("hello"));             // false
console.log(isPalindrome("Was it a car or a cat I saw")); // true
console.log(isPalindrome("No lemon no melon")); // true
```

---

### SOAL 3: Format Angka ke Rupiah
**Easy | 8 menit**

```javascript
// Buat fungsi toRupiah(amount)
// -> Format angka menjadi string Rupiah Indonesia
// -> Format: "Rp1.500.000,00"
// -> Gunakan titik sebagai pemisah ribuan
// -> Gunakan koma sebagai pemisah desimal
// -> Selalu tampilkan 2 desimal
// -> Jika negatif, tambahkan tanda minus: "Rp-500.000,00"

function toRupiah(amount) {
    // Code here
}

// Test:
console.log(toRupiah(1500000));     // "Rp1.500.000,00"
console.log(toRupiah(500));         // "Rp500,00"
console.log(toRupiah(1000000000)); // "Rp1.000.000.000,00"
console.log(toRupiah(-250000));     // "Rp-250.000,00"
console.log(toRupiah(99.5));        // "Rp99,50"
```

---

### SOAL 4: Hitung Kata
**Easy | 7 menit**

```javascript
// Buat fungsi wordCount(text)
// -> Return object yang berisi setiap kata dan jumlah kemunculannya
// -> Case-insensitive (hitung "Hello" dan "hello" sebagai kata yang sama)
// -> Abaikan tanda baca di akhir/awal kata (koma, titik, tanda seru, dll.)
// -> Key di object harus lowercase semua

function wordCount(text) {
    // Code here
}

// Test:
console.log(wordCount("hello world hello"));
// { hello: 2, world: 1 }

console.log(wordCount("The quick brown fox. The fox jumps!"));
// { the: 2, quick: 1, brown: 1, fox: 2, jumps: 1 }

console.log(wordCount("satu, dua, tiga. Satu dua!"));
// { satu: 2, dua: 2, tiga: 1 }
```

---

### SOAL 5: FizzBuzz Plus
**Easy | 7 menit**

```javascript
// Buat fungsi fizzBuzzPlus(n)
// -> Return array berisi 1 sampai n
// -> Angka yang habis dibagi 3: ganti dengan "Fizz"
// -> Angka yang habis dibagi 5: ganti dengan "Buzz"
// -> Angka yang habis dibagi 3 DAN 5: ganti dengan "FizzBuzz"
// -> Angka yang habis dibagi 7: tambahkan "!" di akhir
//    Contoh: 7 -> "7!", 21 -> "FizzBuzz!" (habis 3,5,7)

function fizzBuzzPlus(n) {
    // Code here
}

// Test:
console.log(fizzBuzzPlus(15));
// [1, 2, "Fizz", 4, "Buzz", "Fizz", "7!", 8, "Fizz", "Buzz",
//  11, "Fizz", 13, "14!", "FizzBuzz"]

console.log(fizzBuzzPlus(7));
// [1, 2, "Fizz", 4, "Buzz", "Fizz", "7!"]
```

---

## BAGIAN 2 — Array & Object (Soal 6–10)

---

### SOAL 6: Flatten Array
**Easy | 8 menit**

```javascript
// Buat fungsi flattenArray(arr)
// -> Ratakan array bersarang menjadi satu level (tanpa menggunakan Array.flat())
// -> Bisa menangani nesting yang dalam (lebih dari 2 level)

function flattenArray(arr) {
    // Code here - DILARANG menggunakan Array.flat() atau Array.flatMap()
}

// Test:
console.log(flattenArray([1, [2, 3], [4, [5, 6]]]));
// [1, 2, 3, 4, 5, 6]

console.log(flattenArray([1, [2, [3, [4, [5]]]]]));
// [1, 2, 3, 4, 5]

console.log(flattenArray([[1, 2], [3, 4], [5, 6]]));
// [1, 2, 3, 4, 5, 6]

console.log(flattenArray([1, 2, 3]));
// [1, 2, 3] (sudah flat)
```

---

### SOAL 7: Group By
**Easy | 8 menit**

```javascript
// Buat fungsi groupBy(arr, key)
// -> Kelompokkan array of objects berdasarkan nilai dari key
// -> Return object: { [groupValue]: [...items] }

function groupBy(arr, key) {
    // Code here
}

// Test:
let students = [
    { name: "Andi", grade: "A", city: "Jakarta" },
    { name: "Budi", grade: "B", city: "Bandung" },
    { name: "Citra", grade: "A", city: "Jakarta" },
    { name: "Deni", grade: "B", city: "Surabaya" },
    { name: "Eva", grade: "A", city: "Bandung" }
];

console.log(groupBy(students, "grade"));
// {
//   A: [Andi, Citra, Eva],
//   B: [Budi, Deni]
// }

console.log(groupBy(students, "city"));
// {
//   Jakarta: [Andi, Citra],
//   Bandung: [Budi, Eva],
//   Surabaya: [Deni]
// }
```

---

### SOAL 8: Deep Clone Object
**Easy | 8 menit**

```javascript
// Buat fungsi deepClone(obj)
// -> Buat salinan DALAM (deep copy) dari sebuah object/array
// -> Perubahan pada clone TIDAK boleh mempengaruhi original
// -> Handle: object, array, number, string, boolean, null
// -> DILARANG menggunakan JSON.parse/JSON.stringify atau structuredClone

function deepClone(obj) {
    // Code here
}

// Test:
let original = {
    name: "Andi",
    scores: [85, 90, 78],
    address: { city: "Jakarta", zip: "12345" }
};

let clone = deepClone(original);
clone.name = "Budi";
clone.scores.push(95);
clone.address.city = "Bandung";

console.log(original.name);          // "Andi" (tidak berubah)
console.log(original.scores.length); // 3 (tidak bertambah)
console.log(original.address.city);  // "Jakarta" (tidak berubah)
console.log(clone.name);             // "Budi"
console.log(clone.scores);           // [85, 90, 78, 95]
```

---

### SOAL 9: Array Intersection & Difference
**Easy | 8 menit**

```javascript
// Buat 3 fungsi operasi set pada array:
//
// 1. intersection(a, b) -> elemen yang ADA DI KEDUANYA
// 2. difference(a, b)   -> elemen yang ADA DI a tapi TIDAK DI b
// 3. union(a, b)        -> semua elemen dari keduanya (tanpa duplikat)
//
// Semua fungsi tidak mengubah array original

function intersection(a, b) {
    // Code here
}

function difference(a, b) {
    // Code here
}

function union(a, b) {
    // Code here
}

// Test:
let a = [1, 2, 3, 4, 5];
let b = [3, 4, 5, 6, 7];

console.log(intersection(a, b)); // [3, 4, 5]
console.log(difference(a, b));   // [1, 2]
console.log(union(a, b));        // [1, 2, 3, 4, 5, 6, 7]

// Dengan strings:
let devs = ["React", "Vue", "Angular", "Svelte"];
let wanted = ["Vue", "React", "Next.js"];
console.log(intersection(devs, wanted)); // ["React", "Vue"]
console.log(difference(devs, wanted));   // ["Angular", "Svelte"]
```

---

### SOAL 10: Pipe Function
**Easy | 8 menit**

```javascript
// Buat fungsi pipe(...fns)
// -> Menerima beberapa fungsi sebagai argumen
// -> Return fungsi baru yang menjalankan semua fungsi secara berurutan
// -> Output setiap fungsi menjadi input fungsi berikutnya

function pipe(...fns) {
    // Code here
}

// Test:
const double = x => x * 2;
const addTen = x => x + 10;
const square = x => x * x;
const toStr = x => `Result: ${x}`;

const transform = pipe(double, addTen, square, toStr);
console.log(transform(5));
// double(5) = 10 -> addTen(10) = 20 -> square(20) = 400 -> "Result: 400"

const processName = pipe(
    str => str.trim(),
    str => str.toLowerCase(),
    str => str.replace(/\s+/g, "-")
);
console.log(processName("  Hello World  "));  // "hello-world"
console.log(processName("  Saya Suka JS  ")); // "saya-suka-js"
```

---

## BAGIAN 3 — Class & OOP (Soal 11–13)

---

### SOAL 11: Stack & Queue
**Easy | 10 menit**

```javascript
// Buat dua class:
//
// class Stack (LIFO - Last In, First Out)
//   - push(item) -> tambah ke atas
//   - pop()      -> ambil dari atas, return item (null jika kosong)
//   - peek()     -> lihat item paling atas tanpa mengambil
//   - get size   -> jumlah item
//   - get isEmpty -> true jika kosong
//   - clear()    -> kosongkan stack
//
// class Queue (FIFO - First In, First Out)
//   - enqueue(item) -> tambah ke belakang
//   - dequeue()     -> ambil dari depan, return item (null jika kosong)
//   - front()       -> lihat item paling depan tanpa mengambil
//   - get size
//   - get isEmpty
//   - clear()

class Stack {
    // Code here
}

class Queue {
    // Code here
}

// Test Stack:
let stack = new Stack();
stack.push(1);
stack.push(2);
stack.push(3);
console.log(stack.peek());  // 3
console.log(stack.pop());   // 3
console.log(stack.pop());   // 2
console.log(stack.size);    // 1
console.log(stack.isEmpty); // false

// Test Queue:
let queue = new Queue();
queue.enqueue("A");
queue.enqueue("B");
queue.enqueue("C");
console.log(queue.front());    // "A"
console.log(queue.dequeue());  // "A"
console.log(queue.dequeue());  // "B"
console.log(queue.size);       // 1
console.log(queue.isEmpty);    // false
```

---

### SOAL 12: Simple Calculator Class
**Easy | 10 menit**

```javascript
// Buat class Calculator dengan method chaining:
//   - setValue(n) -> set nilai saat ini, return this
//   - add(n)      -> tambah, return this
//   - subtract(n) -> kurangi, return this
//   - multiply(n) -> kali, return this
//   - divide(n)   -> bagi (jika n=0, tidak lakukan apa-apa & log warning), return this
//   - power(n)    -> pangkat, return this
//   - get result  -> return nilai saat ini
//   - reset()     -> kembali ke 0, return this
//   - history     -> return array semua operasi yang pernah dilakukan
//     format: ["setValue(10)", "add(5)", "multiply(2)"]

class Calculator {
    // Code here
}

// Test:
let calc = new Calculator();

let result = calc
    .setValue(10)
    .add(5)
    .multiply(2)
    .subtract(3)
    .result;

console.log(result); // ((10 + 5) * 2) - 3 = 27

console.log(calc.history);
// ["setValue(10)", "add(5)", "multiply(2)", "subtract(3)"]

calc.reset().setValue(4).power(3);
console.log(calc.result); // 64

calc.divide(0); // Warning: tidak bagi nol
console.log(calc.result); // 64 (tidak berubah)
```

---

### SOAL 13: Event Emitter Sederhana
**Easy | 10 menit**

```javascript
// Buat class EventEmitter:
//   - on(event, listener)    -> daftarkan listener untuk event
//   - off(event, listener)   -> hapus listener untuk event
//   - emit(event, ...args)   -> jalankan semua listener untuk event dengan args
//   - once(event, listener)  -> listener hanya dijalankan SEKALI lalu otomatis off
//   - listenerCount(event)   -> return jumlah listener untuk event

class EventEmitter {
    // Code here
}

// Test:
let emitter = new EventEmitter();

function onData(data) {
    console.log("Data diterima:", data);
}

emitter.on("data", onData);
emitter.on("data", d => console.log("Length:", d.length));

emitter.emit("data", "hello"); // "Data diterima: hello" & "Length: 5"
emitter.emit("data", "world"); // "Data diterima: world" & "Length: 5"

console.log(emitter.listenerCount("data")); // 2

emitter.off("data", onData);
emitter.emit("data", "test"); // hanya "Length: 4"

// once: hanya jalan sekali
emitter.once("connect", () => console.log("Connected!"));
emitter.emit("connect"); // "Connected!"
emitter.emit("connect"); // (tidak ada output)
console.log(emitter.listenerCount("connect")); // 0
```

---

## BAGIAN 4 — Async JavaScript (Soal 14–15)

---

### SOAL 14: Promise Chain Sederhana
**Easy | 10 menit**

```javascript
// Diberikan fungsi helper berikut (jangan diubah):
function getNumber(n) {
    return new Promise(resolve => setTimeout(() => resolve(n), 100));
}

function mayFail(n) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (n < 0) reject(new Error(`Angka negatif: ${n}`));
            else resolve(n * 10);
        }, 100);
    });
}

// Kerjakan menggunakan ASYNC/AWAIT + TRY/CATCH:
//
// 1. Buat fungsi sumAsync(a, b)
//    -> Ambil a dan b menggunakan getNumber() secara PARALEL
//    -> Return hasil penjumlahan keduanya

async function sumAsync(a, b) {
    // Code here
}

// 2. Buat fungsi processNumbers(nums)
//    -> Proses semua angka dengan mayFail() secara PARALEL
//    -> Return: { success: [...results], errors: [...messages] }
//    -> Tidak boleh throw error

async function processNumbers(nums) {
    // Code here
}

// Test:
sumAsync(3, 7).then(sum => console.log("Sum:", sum)); // 10

processNumbers([2, -1, 5, -3, 8]).then(result => {
    console.log("Success:", result.success); // [20, 50, 80]
    console.log("Errors:", result.errors);   // ["Angka negatif: -1", "Angka negatif: -3"]
});
```

---

### SOAL 15: Mini Fetch Simulation
**Easy | 10 menit**

```javascript
// Buat class DataStore:
//   - constructor() -> simpan data lokal, simulasikan "database"
//   - async getAll()     -> return semua data (delay 200ms)
//   - async getById(id)  -> return satu data by id, reject jika tidak ada
//   - async create(data) -> tambah data baru dengan auto-id, return data yang dibuat
//   - async update(id, changes) -> update data, reject jika id tidak ada
//   - async delete(id)  -> hapus data, reject jika tidak ada, return { deleted: true }
//   - async search(query) -> linear search by name (case-insensitive), delay 150ms

class DataStore {
    #db;
    #nextId;

    constructor(initialData = []) {
        this.#db = [...initialData];
        this.#nextId = initialData.length + 1;
    }

    // Code here
}

// Test:
async function runTests() {
    const store = new DataStore([
        { id: 1, name: "Laptop", price: 15000000 },
        { id: 2, name: "Mouse", price: 250000 }
    ]);

    // getAll
    const all = await store.getAll();
    console.log("All:", all.length); // 2

    // getById
    const laptop = await store.getById(1);
    console.log("Found:", laptop.name); // "Laptop"

    // create
    const newItem = await store.create({ name: "Keyboard", price: 500000 });
    console.log("Created id:", newItem.id); // 3

    // update
    const updated = await store.update(1, { price: 14000000 });
    console.log("Updated price:", updated.price); // 14000000

    // delete
    const deleted = await store.delete(2);
    console.log("Deleted:", deleted.deleted); // true
    const remaining = await store.getAll();
    console.log("Remaining:", remaining.length); // 2

    // search
    const found = await store.search("lap");
    console.log("Search result:", found[0].name); // "Laptop"

    // error case
    try {
        await store.getById(999);
    } catch (err) {
        console.log("Error:", err.message); // "Data dengan id 999 tidak ditemukan"
    }
}

runTests();
```

---

## Selesai — Submit via Codework

Pastikan semua test case lolos sebelum submit!
