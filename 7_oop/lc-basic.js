// ## Warm-up: Class Basic

// ---

// ### SOAL 1: Counter Class
// **Easy | 5 menit**

class Counter {
    #count;  // private property

    constructor() {
        this.#count = 0; // inisialisasi count ke 0
    }

    increment() {
        this.#count++; // tambahkan 1 ke count
    }

    decrement() {
        if (this.#count > 0) this.#count--; // kurangi 1 dari count, tapi jangan sampai negatif
    }

    reset() {
        this.#count = 0;
    }

    get value() {
        return this.#count;
    }

    static createFrom(number) {
        const c = new Counter();
        c.#count = number;
        return c;
    }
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

// ---

// ### SOAL 2: Temperature Converter
// **Easy | 5 menit**

class Temperature {
    #celsius;

    constructor(value, unit) {
        if (unit === "C") {
            this.#celsius = value;
        } else if (unit === "F") {
            this.#celsius = (value - 32) * 5 / 9;
        } else if (unit === "K") {
            this.#celsius = value - 273.15;
        }
        this._unit = unit;
        this._value = value;
    }

    get celsius() {
        return this.#celsius;
    }

    get fahrenheit() {
        return (this.#celsius * 9 / 5) + 32;
    }

    get kelvin() {
        return this.#celsius + 273.15;
    }

    toString() {
        return `${this._value}°${this._unit}`;
    }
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

// ---

// ### SOAL 3: Playlist Class
// **Easy | 5 menit**

class Playlist {
    constructor(name) {
        this.name = name;
        this.songs = [];
    }

    addSong(title, artist, duration) {
        this.songs.push({ title, artist, duration });
    }

    removeSong(title) {
        this.songs = this.songs.filter(s => s.title !== title);
    }

    get totalDuration() {
        const total = this.songs.reduce((sum, s) => sum + s.duration, 0);
        const mm = Math.floor(total / 60);
        const ss = String(total % 60).padStart(2, "0");
        return `${mm}:${ss}`;
    }

    get songCount() {
        return this.songs.length;
    }

    shuffle() {
        const copy = [...this.songs];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }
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

// ---

// ### SOAL 4: Validator Class
// **Medium | 5 menit**

class Validator {
    static isEmail(str) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str);
    }

    static isPhone(str) {
        return /^08\d{8,11}$/.test(str);
    }

    static isStrongPassword(str) {
        return str.length >= 8 &&
            /[A-Z]/.test(str) &&
            /[a-z]/.test(str) &&
            /[0-9]/.test(str);
    }

    static sanitize(str) {
        return str.trim().replace(/<[^>]*>/g, "");
    }
}

// Test:
console.log(Validator.isEmail("andi@mail.com"));      // true
console.log(Validator.isEmail("invalid"));            // false

console.log(Validator.isPhone("081234567890"));       // true
console.log(Validator.isPhone("12345"));              // false

console.log(Validator.isStrongPassword("Abc12345"));  // true
console.log(Validator.isStrongPassword("abc123"));    // false

console.log(Validator.sanitize("  <b>Hello</b>  ")); // "Hello"
