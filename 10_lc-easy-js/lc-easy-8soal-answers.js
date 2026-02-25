// ============================================================
// KUNCI JAWABAN — Live Coding Test Easy JS (8 Soal)
// Untuk Mentor / Tidak dibagikan ke peserta
// ============================================================
// Semua jawaban menggunakan logika manual (loop, rekursi)
// sesuai aturan pembatasan built-in di soal.
// ============================================================


// ============================================================
// SOAL 1: Balik Kata
// Teknik: two-pointer swap manual, hindari .reverse()
// ============================================================

function reverseWords(sentence) {
    // Bersihkan spasi awal/akhir, lalu pecah per spasi
    const tokens = sentence.trim().split(" ");

    // Buang elemen kosong "" yang muncul dari spasi ganda
    const words = [];
    for (let i = 0; i < tokens.length; i++) {
        if (tokens[i] !== "") {
            words.push(tokens[i]);
        }
    }

    // Balik urutan array dengan two-pointer (tanpa .reverse())
    let left = 0;
    let right = words.length - 1;
    while (left < right) {
        const temp = words[left];
        words[left] = words[right];
        words[right] = temp;
        left++;
        right--;
    }

    // Gabungkan kembali
    let result = "";
    for (let i = 0; i < words.length; i++) {
        if (i > 0) result += " ";
        result += words[i];
    }
    return result;
}

console.log("=== SOAL 1 ===");
console.log(reverseWords("Hello World"));           // "World Hello"
console.log(reverseWords("Saya suka JavaScript"));  // "JavaScript suka Saya"
console.log(reverseWords("  banyak   spasi  "));    // "spasi banyak"
console.log(reverseWords("satu"));                  // "satu"


// ============================================================
// SOAL 2: Cek Palindrome
// Teknik: charCodeAt untuk saring karakter, two-pointer tanpa .reverse()
// ============================================================

function isPalindrome(str) {
    const lower = str.toLowerCase();

    // Buat string hanya dari karakter valid (huruf & angka)
    let clean = "";
    for (let i = 0; i < lower.length; i++) {
        const code = lower.charCodeAt(i);
        const isLower  = code >= 97 && code <= 122; // a-z
        const isDigit  = code >= 48 && code <= 57;  // 0-9
        if (isLower || isDigit) {
            clean += lower[i];
        }
    }

    // Bandingkan dari depan dan belakang (two-pointer)
    let left = 0;
    let right = clean.length - 1;
    while (left < right) {
        if (clean[left] !== clean[right]) return false;
        left++;
        right--;
    }
    return true;
}

console.log("\n=== SOAL 2 ===");
console.log(isPalindrome("racecar"));                         // true
console.log(isPalindrome("A man a plan a canal Panama"));     // true
console.log(isPalindrome("hello"));                           // false
console.log(isPalindrome("Was it a car or a cat I saw"));     // true
console.log(isPalindrome("No lemon no melon"));               // true


// ============================================================
// SOAL 3: Format Angka ke Rupiah
// Teknik: Math.round untuk hindari float, loop manual untuk pemisah ribuan
// ============================================================

function toRupiah(amount) {
    const isNegative = amount < 0;
    const abs = Math.abs(amount);

    // Gunakan sen agar tidak ada masalah floating point
    const totalSen = Math.round(abs * 100);
    const bulat    = Math.floor(totalSen / 100);  // bagian bulat
    const sen      = totalSen % 100;              // bagian desimal (0-99)

    // Format bagian bulat dengan pemisah ribuan (titik)
    const str = String(bulat);
    let formatted = "";
    for (let i = 0; i < str.length; i++) {
        // Hitung posisi dari belakang
        const posFromBack = str.length - 1 - i;
        formatted += str[i];
        // Tambahkan "." setiap 3 digit dari belakang (kecuali posisi terakhir)
        if (posFromBack > 0 && posFromBack % 3 === 0) {
            formatted += ".";
        }
    }

    // Format desimal selalu 2 digit
    let senStr = String(sen);
    if (senStr.length === 1) senStr = "0" + senStr;

    return "Rp" + (isNegative ? "-" : "") + formatted + "," + senStr;
}

console.log("\n=== SOAL 3 ===");
console.log(toRupiah(1500000));     // "Rp1.500.000,00"
console.log(toRupiah(500));         // "Rp500,00"
console.log(toRupiah(1000000000)); // "Rp1.000.000.000,00"
console.log(toRupiah(-250000));     // "Rp-250.000,00"
console.log(toRupiah(99.5));        // "Rp99,50"


// ============================================================
// SOAL 4: Hitung Frekuensi Kata
// Teknik: charCodeAt untuk bersihkan tanda baca, loop manual
// ============================================================

function wordCount(text) {
    if (!text) return {};

    const lower = text.toLowerCase();
    const tokens = lower.split(" ");
    const result = {};

    for (let i = 0; i < tokens.length; i++) {
        let token = tokens[i];

        // Bersihkan karakter tidak valid dari AWAL token
        let start = 0;
        while (start < token.length) {
            const code = token.charCodeAt(start);
            const valid = (code >= 97 && code <= 122) || (code >= 48 && code <= 57);
            if (valid) break;
            start++;
        }

        // Bersihkan karakter tidak valid dari AKHIR token
        let end = token.length - 1;
        while (end >= start) {
            const code = token.charCodeAt(end);
            const valid = (code >= 97 && code <= 122) || (code >= 48 && code <= 57);
            if (valid) break;
            end--;
        }

        // Ambil kata bersih
        let word = "";
        for (let j = start; j <= end; j++) {
            word += token[j];
        }

        // Hitung jika kata tidak kosong
        if (word.length > 0) {
            result[word] = (result[word] || 0) + 1;
        }
    }

    return result;
}

console.log("\n=== SOAL 4 ===");
console.log(wordCount("hello world hello"));
// { hello: 2, world: 1 }
console.log(wordCount("The quick brown fox. The fox jumps!"));
// { the: 2, quick: 1, brown: 1, fox: 2, jumps: 1 }
console.log(wordCount("satu, dua, tiga. Satu dua!"));
// { satu: 2, dua: 2, tiga: 1 }


// ============================================================
// SOAL 5: FizzBuzz Plus
// Teknik: for loop + if-else bertingkat, String() untuk konversi
// ============================================================

function fizzBuzzPlus(n) {
    const result = [];

    for (let i = 1; i <= n; i++) {
        let val;

        // Cek FizzBuzz (habis 3 DAN 5) dulu, baru Fizz, baru Buzz
        if (i % 3 === 0 && i % 5 === 0) {
            val = "FizzBuzz";
        } else if (i % 3 === 0) {
            val = "Fizz";
        } else if (i % 5 === 0) {
            val = "Buzz";
        } else {
            val = i; // angka asli (number)
        }

        // Setelah keputusan di atas, cek habis 7
        if (i % 7 === 0) {
            // Pastikan val berupa string sebelum tambah "!"
            val = String(val) + "!";
        }

        result.push(val);
    }

    return result;
}

console.log("\n=== SOAL 5 ===");
console.log(fizzBuzzPlus(15));
// [1, 2, "Fizz", 4, "Buzz", "Fizz", "7!", 8, "Fizz", "Buzz",
//  11, "Fizz", 13, "14!", "FizzBuzz"]
console.log(fizzBuzzPlus(7));
// [1, 2, "Fizz", 4, "Buzz", "Fizz", "7!"]
console.log(fizzBuzzPlus(21));
// [..., 19, "Buzz", "FizzBuzz!"]


// ============================================================
// SOAL 6: Flatten Array
// Teknik: rekursi + Array.isArray, tanpa .flat() / .reduce()
// ============================================================

function flattenArray(arr) {
    const result = [];

    for (let i = 0; i < arr.length; i++) {
        const item = arr[i];

        if (Array.isArray(item)) {
            // Rekursif: flatten item yang merupakan array
            const flattened = flattenArray(item);
            // Push satu per satu ke result
            for (let j = 0; j < flattened.length; j++) {
                result.push(flattened[j]);
            }
        } else {
            result.push(item);
        }
    }

    return result;
}

console.log("\n=== SOAL 6 ===");
console.log(flattenArray([1, [2, 3], [4, [5, 6]]]));    // [1,2,3,4,5,6]
console.log(flattenArray([1, [2, [3, [4, [5]]]]]));      // [1,2,3,4,5]
console.log(flattenArray([[1, 2], [3, 4], [5, 6]]));     // [1,2,3,4,5,6]
console.log(flattenArray([1, 2, 3]));                    // [1,2,3]


// ============================================================
// SOAL 7: Group By
// Teknik: for...of loop + akses property dinamis, tanpa .reduce()
// ============================================================

function groupBy(arr, key) {
    const result = {};

    for (const item of arr) {
        // Ambil nilai group dari property key
        const groupName = item[key];

        // Skip jika item tidak punya key tersebut
        if (groupName === undefined || groupName === null) continue;

        // Buat array baru jika grup belum ada
        if (result[groupName] === undefined) {
            result[groupName] = [];
        }

        // Masukkan item ke grup
        result[groupName].push(item);
    }

    return result;
}

console.log("\n=== SOAL 7 ===");
const students = [
    { name: "Andi",  grade: "A", city: "Jakarta"  },
    { name: "Budi",  grade: "B", city: "Bandung"  },
    { name: "Citra", grade: "A", city: "Jakarta"  },
    { name: "Deni",  grade: "B", city: "Surabaya" },
    { name: "Eva",   grade: "A", city: "Bandung"  }
];

const byGrade = groupBy(students, "grade");
console.log(byGrade["A"].map(s => s.name)); // ["Andi", "Citra", "Eva"]
console.log(byGrade["B"].map(s => s.name)); // ["Budi", "Deni"]

const byCity = groupBy(students, "city");
console.log(byCity["Jakarta"].map(s => s.name));  // ["Andi", "Citra"]
console.log(byCity["Surabaya"].map(s => s.name)); // ["Deni"]

console.log(groupBy([], "grade")); // {}


// ============================================================
// SOAL 8: Calculator dengan Method Chaining
// Teknik: private field, return this, getter
// ============================================================

class Calculator {
    #value;
    #history;

    constructor() {
        this.#value   = 0;
        this.#history = [];
    }

    setValue(n) {
        this.#value = n;
        this.#history.push(`setValue(${n})`);
        return this; // kunci method chaining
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
        this.#history.push(`divide(${n})`); // catat dulu, meski 0
        if (n === 0) {
            console.log("Warning: tidak bisa dibagi nol!");
            return this; // nilai tidak berubah
        }
        this.#value /= n;
        return this;
    }

    power(n) {
        this.#value = Math.pow(this.#value, n);
        this.#history.push(`power(${n})`);
        return this;
    }

    reset() {
        this.#value   = 0;
        this.#history = [];        // kosongkan dulu
        this.#history.push("reset()"); // baru catat reset
        return this;
    }

    get result() {
        return this.#value;
    }

    get history() {
        // Return salinan agar tidak bisa dimodifikasi dari luar
        const copy = [];
        for (let i = 0; i < this.#history.length; i++) {
            copy.push(this.#history[i]);
        }
        return copy;
    }
}

console.log("\n=== SOAL 8 ===");

const calc = new Calculator();

// Test 1: method chaining
const result = calc
    .setValue(10)
    .add(5)
    .multiply(2)
    .subtract(3)
    .result;
console.log(result);       // 27

// Test 2: history
console.log(calc.history); // ["setValue(10)", "add(5)", "multiply(2)", "subtract(3)"]

// Test 3: reset dan power
calc.reset().setValue(4).power(3);
console.log(calc.result);  // 64

// Test 4: divide by zero
calc.divide(0);            // Warning: tidak bisa dibagi nol!
console.log(calc.result);  // 64 (tidak berubah)

// Test 5: history setelah reset
console.log(calc.history); // ["reset()", "setValue(4)", "power(3)", "divide(0)"]
