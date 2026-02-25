// ## Warm-up: Callback & Promise Basics

// ---

// ### SOAL 1: Callback Sederhana
// **Easy | 5 menit**

function delay(ms, callback) {
    setTimeout(callback, ms);
}

function withLoading(message, task, callback) {
    console.log("[Loading] " + message);
    const result = task();
    console.log("[Done] " + message);
    callback(null, result);
}

function repeatCallback(times, interval, callback) {
    for (let i = 1; i <= times; i++) {
        setTimeout(() => callback(i), interval * i);
    }
}

// Test:
delay(500, () => console.log("500ms berlalu!"));

withLoading(
    "Menghitung...",
    () => 42 * 2,
    (err, result) => console.log("Hasil:", result) // 84
);

repeatCallback(3, 300, (n) => console.log(`Panggilan ke-${n}`));

// ---

// ### SOAL 2: Membuat Promise
// **Easy | 5 menit**

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function randomSuccess(successRate) {
    return new Promise((resolve, reject) => {
        if (Math.random() < successRate) {
            resolve("success!");
        } else {
            reject(new Error("failed!"));
        }
    });
}

function fetchMock(endpoint) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (endpoint === "/users") {
                resolve([
                    { id: 1, name: "Andi" },
                    { id: 2, name: "Budi" },
                    { id: 3, name: "Citra" }
                ]);
            } else if (endpoint === "/products") {
                resolve([
                    { id: 1, name: "Laptop" },
                    { id: 2, name: "Mouse" }
                ]);
            } else {
                reject(new Error("404 Not Found"));
            }
        }, 300);
    });
}

// Test:
wait(500).then(() => console.log("500ms berlalu!"));

randomSuccess(0.7)
    .then(msg => console.log("Sukses:", msg))
    .catch(err => console.log("Gagal:", err.message));

fetchMock("/users")
    .then(users => console.log("Users:", users.length))    // 3
    .catch(err => console.log("Error:", err.message));

fetchMock("/unknown")
    .then(data => console.log("Data:", data))
    .catch(err => console.log("Error:", err.message));     // "404 Not Found"

// ---

// ### SOAL 3: Promise .then() & .catch()
// **Easy | 5 menit**

function getUser(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (id === 0) return reject(new Error("User tidak ditemukan"));
            resolve({ id, name: `User_${id}`, score: id * 10 });
        }, 200);
    });
}

// Test 1: Print nama dan score
getUser(1)
    .then(user => console.log(`Nama: ${user.name}, Score: ${user.score}`));

// Test 2: Tangkap error
getUser(0)
    .catch(err => console.log("Error:", err.message));

// Test 3: Transformasi + badge
getUser(5)
    .then(user => {
        const badge = user.score >= 30 ? "🏆 Top Performer" : "Reguler";
        return { ...user, badge };
    })
    .then(result => console.log(`${result.name} - ${result.badge}`));

// Test 4: .finally()
getUser(3)
    .then(user => console.log("User:", user.name))
    .catch(err => console.log("Error:", err.message))
    .finally(() => console.log("Request selesai"));

// ---

// ### SOAL 4: Predict the Output
// **Medium | 5 menit**

// Jawaban: 1, 5, 9, 3, 7, 4, 8, 2, 6
// Penjelasan:
//   Sync dahulu: console.log("1"), console.log("5"), console.log("9")
//   Microtask (Promise): "3", "7" -> lanjut "4", "8"
//   Macrotask (setTimeout 0): "2"
//   Macrotask (setTimeout 100): "6"

console.log("--- Predict Output ---");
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
// Output: 1, 5, 9, 3, 7, 4, 8, 2, 6
