// ============================================================
// KUNCI JAWABAN — Live Coding Test Easy JavaScript
// (Untuk Mentor / Tidak dibagikan ke peserta)
// ============================================================

// ============================================================
// BAGIAN 1 — String & Number
// ============================================================

// SOAL 1: Balik Kata
function reverseWords(sentence) {
    return sentence.trim().split(/\s+/).reverse().join(" ");
}

console.log(reverseWords("Hello World"));           // "World Hello"
console.log(reverseWords("Saya suka JavaScript"));  // "JavaScript suka Saya"
console.log(reverseWords("  banyak   spasi  "));    // "spasi banyak"
console.log(reverseWords("satu"));                  // "satu"

// ---

// SOAL 2: Cek Palindrome
function isPalindrome(str) {
    const clean = str.toLowerCase().replace(/[^a-z0-9]/g, "");
    return clean === clean.split("").reverse().join("");
}

console.log(isPalindrome("racecar"));                         // true
console.log(isPalindrome("A man a plan a canal Panama"));     // true
console.log(isPalindrome("hello"));                           // false
console.log(isPalindrome("Was it a car or a cat I saw"));     // true
console.log(isPalindrome("No lemon no melon"));               // true

// ---

// SOAL 3: Format Angka ke Rupiah
function toRupiah(amount) {
    const isNegative = amount < 0;
    const abs = Math.abs(amount);
    const [integer, decimal] = abs.toFixed(2).split(".");
    const formatted = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return `Rp${isNegative ? "-" : ""}${formatted},${decimal}`;
}

console.log(toRupiah(1500000));     // "Rp1.500.000,00"
console.log(toRupiah(500));         // "Rp500,00"
console.log(toRupiah(1000000000)); // "Rp1.000.000.000,00"
console.log(toRupiah(-250000));     // "Rp-250.000,00"
console.log(toRupiah(99.5));        // "Rp99,50"

// ---

// SOAL 4: Hitung Kata
function wordCount(text) {
    const words = text.toLowerCase().match(/[a-z0-9]+/g) || [];
    return words.reduce((acc, word) => {
        acc[word] = (acc[word] || 0) + 1;
        return acc;
    }, {});
}

console.log(wordCount("hello world hello"));
// { hello: 2, world: 1 }
console.log(wordCount("The quick brown fox. The fox jumps!"));
// { the: 2, quick: 1, brown: 1, fox: 2, jumps: 1 }
console.log(wordCount("satu, dua, tiga. Satu dua!"));
// { satu: 2, dua: 2, tiga: 1 }

// ---

// SOAL 5: FizzBuzz Plus
function fizzBuzzPlus(n) {
    const result = [];
    for (let i = 1; i <= n; i++) {
        let val = "";
        if (i % 3 === 0) val += "Fizz";
        if (i % 5 === 0) val += "Buzz";
        if (!val) val = i;         // Bukan kelipatan 3 atau 5 -> pakai angka
        if (i % 7 === 0) val += "!"; // Kelipatan 7 -> tambahkan "!"
        result.push(val);
    }
    return result;
}

console.log(fizzBuzzPlus(15));
// [1, 2, "Fizz", 4, "Buzz", "Fizz", "7!", 8, "Fizz", "Buzz",
//  11, "Fizz", 13, "14!", "FizzBuzz"]
console.log(fizzBuzzPlus(7));
// [1, 2, "Fizz", 4, "Buzz", "Fizz", "7!"]

// ============================================================
// BAGIAN 2 — Array & Object
// ============================================================

// SOAL 6: Flatten Array
function flattenArray(arr) {
    const result = [];
    for (const item of arr) {
        if (Array.isArray(item)) {
            result.push(...flattenArray(item)); // Rekursif
        } else {
            result.push(item);
        }
    }
    return result;
}

console.log(flattenArray([1, [2, 3], [4, [5, 6]]]));    // [1,2,3,4,5,6]
console.log(flattenArray([1, [2, [3, [4, [5]]]]]]);      // [1,2,3,4,5]
console.log(flattenArray([[1, 2], [3, 4], [5, 6]]));     // [1,2,3,4,5,6]
console.log(flattenArray([1, 2, 3]));                    // [1,2,3]

// ---

// SOAL 7: Group By
function groupBy(arr, key) {
    return arr.reduce((acc, item) => {
        const group = item[key];
        if (!acc[group]) acc[group] = [];
        acc[group].push(item);
        return acc;
    }, {});
}

let students = [
    { name: "Andi", grade: "A", city: "Jakarta" },
    { name: "Budi", grade: "B", city: "Bandung" },
    { name: "Citra", grade: "A", city: "Jakarta" },
    { name: "Deni", grade: "B", city: "Surabaya" },
    { name: "Eva", grade: "A", city: "Bandung" }
];

const byGrade = groupBy(students, "grade");
console.log(Object.keys(byGrade)); // ["A", "B"]
console.log(byGrade["A"].map(s => s.name)); // ["Andi", "Citra", "Eva"]

const byCity = groupBy(students, "city");
console.log(byCity["Jakarta"].map(s => s.name)); // ["Andi", "Citra"]

// ---

// SOAL 8: Deep Clone Object
function deepClone(obj) {
    if (obj === null || typeof obj !== "object") return obj;
    if (Array.isArray(obj)) return obj.map(item => deepClone(item));

    const clone = {};
    for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            clone[key] = deepClone(obj[key]);
        }
    }
    return clone;
}

let original = {
    name: "Andi",
    scores: [85, 90, 78],
    address: { city: "Jakarta", zip: "12345" }
};

let clone = deepClone(original);
clone.name = "Budi";
clone.scores.push(95);
clone.address.city = "Bandung";

console.log(original.name);          // "Andi"
console.log(original.scores.length); // 3
console.log(original.address.city);  // "Jakarta"
console.log(clone.name);             // "Budi"
console.log(clone.scores);           // [85, 90, 78, 95]

// ---

// SOAL 9: Intersection & Difference
function intersection(a, b) {
    return a.filter(item => b.includes(item));
}

function difference(a, b) {
    return a.filter(item => !b.includes(item));
}

function union(a, b) {
    return [...new Set([...a, ...b])];
}

let setA = [1, 2, 3, 4, 5];
let setB = [3, 4, 5, 6, 7];
console.log(intersection(setA, setB)); // [3, 4, 5]
console.log(difference(setA, setB));   // [1, 2]
console.log(union(setA, setB));        // [1, 2, 3, 4, 5, 6, 7]

let devs = ["React", "Vue", "Angular", "Svelte"];
let wanted = ["Vue", "React", "Next.js"];
console.log(intersection(devs, wanted)); // ["React", "Vue"]
console.log(difference(devs, wanted));   // ["Angular", "Svelte"]

// ---

// SOAL 10: Pipe Function
function pipe(...fns) {
    return function(value) {
        return fns.reduce((acc, fn) => fn(acc), value);
    };
}

const double = x => x * 2;
const addTen = x => x + 10;
const square = x => x * x;
const toStr = x => `Result: ${x}`;

const transform = pipe(double, addTen, square, toStr);
console.log(transform(5)); // "Result: 400"

const processName = pipe(
    str => str.trim(),
    str => str.toLowerCase(),
    str => str.replace(/\s+/g, "-")
);
console.log(processName("  Hello World  "));  // "hello-world"
console.log(processName("  Saya Suka JS  ")); // "saya-suka-js"

// ============================================================
// BAGIAN 3 — Class & OOP
// ============================================================

// SOAL 11: Stack & Queue
class Stack {
    #items;

    constructor() {
        this.#items = [];
    }

    push(item) {
        this.#items.push(item);
    }

    pop() {
        return this.#items.length === 0 ? null : this.#items.pop();
    }

    peek() {
        return this.#items.length === 0 ? null : this.#items[this.#items.length - 1];
    }

    get size() {
        return this.#items.length;
    }

    get isEmpty() {
        return this.#items.length === 0;
    }

    clear() {
        this.#items = [];
    }
}

class Queue {
    #items;

    constructor() {
        this.#items = [];
    }

    enqueue(item) {
        this.#items.push(item);
    }

    dequeue() {
        return this.#items.length === 0 ? null : this.#items.shift();
    }

    front() {
        return this.#items.length === 0 ? null : this.#items[0];
    }

    get size() {
        return this.#items.length;
    }

    get isEmpty() {
        return this.#items.length === 0;
    }

    clear() {
        this.#items = [];
    }
}

// Test Stack:
let stack = new Stack();
stack.push(1); stack.push(2); stack.push(3);
console.log(stack.peek());  // 3
console.log(stack.pop());   // 3
console.log(stack.pop());   // 2
console.log(stack.size);    // 1
console.log(stack.isEmpty); // false

// Test Queue:
let queue = new Queue();
queue.enqueue("A"); queue.enqueue("B"); queue.enqueue("C");
console.log(queue.front());    // "A"
console.log(queue.dequeue());  // "A"
console.log(queue.dequeue());  // "B"
console.log(queue.size);       // 1
console.log(queue.isEmpty);    // false

// ---

// SOAL 12: Calculator dengan Method Chaining
class Calculator {
    #value;
    #history;

    constructor() {
        this.#value = 0;
        this.#history = [];
    }

    setValue(n) {
        this.#value = n;
        this.#history.push(`setValue(${n})`);
        return this;
    }

    add(n) {
        this.#value += n;
        this.#history.push(`add(${n})`);
        return this;
    }

    subtract(n) {
        this.#value -= n;
        this.#history.push(`subtract(${n})`);
        return this;
    }

    multiply(n) {
        this.#value *= n;
        this.#history.push(`multiply(${n})`);
        return this;
    }

    divide(n) {
        if (n === 0) {
            console.log("Warning: tidak bisa dibagi nol!");
            return this;
        }
        this.#value /= n;
        this.#history.push(`divide(${n})`);
        return this;
    }

    power(n) {
        this.#value = Math.pow(this.#value, n);
        this.#history.push(`power(${n})`);
        return this;
    }

    get result() {
        return this.#value;
    }

    get history() {
        return [...this.#history];
    }

    reset() {
        this.#value = 0;
        this.#history = [];
        return this;
    }
}

let calc = new Calculator();
let result = calc.setValue(10).add(5).multiply(2).subtract(3).result;
console.log(result);       // 27
console.log(calc.history); // ["setValue(10)", "add(5)", "multiply(2)", "subtract(3)"]

calc.reset().setValue(4).power(3);
console.log(calc.result);  // 64

calc.divide(0);            // Warning
console.log(calc.result);  // 64

// ---

// SOAL 13: Event Emitter
class EventEmitter {
    #events;

    constructor() {
        this.#events = new Map();
    }

    on(event, listener) {
        if (!this.#events.has(event)) this.#events.set(event, []);
        this.#events.get(event).push(listener);
        return this;
    }

    off(event, listener) {
        if (!this.#events.has(event)) return this;
        const listeners = this.#events.get(event).filter(l => l !== listener);
        this.#events.set(event, listeners);
        return this;
    }

    emit(event, ...args) {
        if (!this.#events.has(event)) return this;
        this.#events.get(event).forEach(listener => listener(...args));
        return this;
    }

    once(event, listener) {
        const wrapper = (...args) => {
            listener(...args);
            this.off(event, wrapper);
        };
        this.on(event, wrapper);
        return this;
    }

    listenerCount(event) {
        return this.#events.get(event)?.length ?? 0;
    }
}

let emitter = new EventEmitter();

function onData(data) { console.log("Data diterima:", data); }

emitter.on("data", onData);
emitter.on("data", d => console.log("Length:", d.length));

emitter.emit("data", "hello"); // "Data diterima: hello" & "Length: 5"
emitter.emit("data", "world"); // "Data diterima: world" & "Length: 5"
console.log(emitter.listenerCount("data")); // 2

emitter.off("data", onData);
emitter.emit("data", "test"); // hanya "Length: 4"

emitter.once("connect", () => console.log("Connected!"));
emitter.emit("connect"); // "Connected!"
emitter.emit("connect"); // (tidak ada output)
console.log(emitter.listenerCount("connect")); // 0

// ============================================================
// BAGIAN 4 — Async JavaScript
// ============================================================

// SOAL 14: Promise Chain Sederhana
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

async function sumAsync(a, b) {
    const [numA, numB] = await Promise.all([getNumber(a), getNumber(b)]);
    return numA + numB;
}

async function processNumbers(nums) {
    const settled = await Promise.allSettled(nums.map(n => mayFail(n)));
    const success = settled.filter(r => r.status === "fulfilled").map(r => r.value);
    const errors = settled.filter(r => r.status === "rejected").map(r => r.reason.message);
    return { success, errors };
}

sumAsync(3, 7).then(sum => console.log("Sum:", sum)); // 10

processNumbers([2, -1, 5, -3, 8]).then(result => {
    console.log("Success:", result.success); // [20, 50, 80]
    console.log("Errors:", result.errors);   // ["Angka negatif: -1", "Angka negatif: -3"]
});

// ---

// SOAL 15: DataStore
class DataStore {
    #db;
    #nextId;

    constructor(initialData = []) {
        this.#db = initialData.map(item => ({ ...item }));
        this.#nextId = initialData.length > 0
            ? Math.max(...initialData.map(i => i.id)) + 1
            : 1;
    }

    async getAll() {
        return new Promise(resolve =>
            setTimeout(() => resolve([...this.#db]), 200)
        );
    }

    async getById(id) {
        return new Promise((resolve, reject) =>
            setTimeout(() => {
                const item = this.#db.find(i => i.id === id);
                if (!item) reject(new Error(`Data dengan id ${id} tidak ditemukan`));
                else resolve({ ...item });
            }, 200)
        );
    }

    async create(data) {
        return new Promise(resolve =>
            setTimeout(() => {
                const newItem = { id: this.#nextId++, ...data };
                this.#db.push(newItem);
                resolve({ ...newItem });
            }, 200)
        );
    }

    async update(id, changes) {
        return new Promise((resolve, reject) =>
            setTimeout(() => {
                const idx = this.#db.findIndex(i => i.id === id);
                if (idx === -1) reject(new Error(`Data dengan id ${id} tidak ditemukan`));
                else {
                    this.#db[idx] = { ...this.#db[idx], ...changes };
                    resolve({ ...this.#db[idx] });
                }
            }, 200)
        );
    }

    async delete(id) {
        return new Promise((resolve, reject) =>
            setTimeout(() => {
                const idx = this.#db.findIndex(i => i.id === id);
                if (idx === -1) reject(new Error(`Data dengan id ${id} tidak ditemukan`));
                else {
                    this.#db.splice(idx, 1);
                    resolve({ deleted: true });
                }
            }, 200)
        );
    }

    async search(query) {
        return new Promise(resolve =>
            setTimeout(() => {
                const results = this.#db.filter(i =>
                    i.name?.toLowerCase().includes(query.toLowerCase())
                );
                resolve(results.map(i => ({ ...i })));
            }, 150)
        );
    }
}

async function runTests() {
    const store = new DataStore([
        { id: 1, name: "Laptop", price: 15000000 },
        { id: 2, name: "Mouse", price: 250000 }
    ]);

    const all = await store.getAll();
    console.log("All:", all.length); // 2

    const laptop = await store.getById(1);
    console.log("Found:", laptop.name); // "Laptop"

    const newItem = await store.create({ name: "Keyboard", price: 500000 });
    console.log("Created id:", newItem.id); // 3

    const updated = await store.update(1, { price: 14000000 });
    console.log("Updated price:", updated.price); // 14000000

    const deleted = await store.delete(2);
    console.log("Deleted:", deleted.deleted); // true
    const remaining = await store.getAll();
    console.log("Remaining:", remaining.length); // 2

    const found = await store.search("lap");
    console.log("Search result:", found[0].name); // "Laptop"

    try {
        await store.getById(999);
    } catch (err) {
        console.log("Error:", err.message); // "Data dengan id 999 tidak ditemukan"
    }
}

runTests();
