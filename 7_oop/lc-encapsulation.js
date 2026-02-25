// ## CORE — ENCAPSULATION

// ---

// ### SOAL 5: Inventory Item
// **Medium | 7 menit**

class InventoryItem {
    #price;
    #quantity;
    #minStock;

    constructor(name, price, quantity, minStock = 5) {
        this.name = name;
        this.#price = price;
        this.#quantity = quantity;
        this.#minStock = minStock;
    }

    restock(qty) {
        this.#quantity += qty;
        console.log(`Restock ${qty} unit. Stok sekarang: ${this.#quantity}`);
    }

    sell(qty) {
        if (qty > this.#quantity) {
            console.log(`Stok tidak cukup! (hanya ada ${this.#quantity})`);
            return;
        }
        this.#quantity -= qty;
        console.log(`Berhasil menjual ${qty} unit.`);
    }

    get price() {
        return `Rp${this.#price.toLocaleString("id-ID")}`;
    }

    set price(value) {
        if (value < 0) {
            console.log("Harga tidak boleh negatif!");
            return;
        }
        if (value > this.#price * 1.5) {
            console.log("Kenaikan harga melebihi 50%!");
            return;
        }
        this.#price = value;
    }

    get isLowStock() {
        return this.#quantity <= this.#minStock;
    }

    get totalValue() {
        return this.#price * this.#quantity;
    }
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

// ---

// ### SOAL 6: User Authentication System
// **Medium | 8 menit**

class AuthSystem {
    #users;
    #currentUser;
    #maxAttempts;

    constructor() {
        this.#users = new Map();
        this.#currentUser = null;
        this.#maxAttempts = 3;
    }

    register(username, password, role = "user") {
        if (this.#users.has(username)) {
            console.log("Username sudah terdaftar!");
            return;
        }
        if (password.length < 6) {
            console.log("Password minimal 6 karakter!");
            return;
        }
        this.#users.set(username, { password, role, attempts: 0, locked: false });
        console.log(`User "${username}" berhasil didaftarkan.`);
    }

    login(username, password) {
        const user = this.#users.get(username);
        if (!user) {
            console.log("User tidak ditemukan!");
            return;
        }
        if (user.locked) {
            console.log("Akun terkunci!");
            return;
        }
        if (user.password !== password) {
            user.attempts++;
            const sisa = this.#maxAttempts - user.attempts;
            if (sisa <= 0) {
                user.locked = true;
                console.log("Password salah! Sisa: 0");
            } else {
                console.log(`Password salah! Sisa: ${sisa}`);
            }
            return;
        }
        user.attempts = 0;
        this.#currentUser = { username, role: user.role };
        console.log(`Welcome, ${username}!`);
    }

    logout() {
        this.#currentUser = null;
        console.log("Logout berhasil.");
    }

    get isLoggedIn() {
        return this.#currentUser !== null;
    }

    get currentUser() {
        return this.#currentUser;
    }

    hasPermission(action) {
        if (!this.#currentUser) return false;
        if (this.#currentUser.role === "admin") return true;
        return action === "read";
    }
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

// ---

// ### SOAL 7: Score Tracker
// **Medium | 7 menit**

class ScoreTracker {
    #scores;

    constructor() {
        this.#scores = new Map();
    }

    addScore(name, score) {
        if (score < 0 || score > 100) {
            console.log("Nilai harus antara 0-100!");
            return;
        }
        if (!this.#scores.has(name)) {
            this.#scores.set(name, []);
        }
        this.#scores.get(name).push(score);
    }

    getAverage(name) {
        const scores = this.#scores.get(name);
        if (!scores || scores.length === 0) return 0;
        return scores.reduce((sum, s) => sum + s, 0) / scores.length;
    }

    getHighest(name) {
        const scores = this.#scores.get(name);
        if (!scores || scores.length === 0) return 0;
        return Math.max(...scores);
    }

    get leaderboard() {
        const result = [];
        for (const [name, scores] of this.#scores) {
            const average = this.getAverage(name);
            result.push({ name, average, totalScores: scores.length });
        }
        return result.sort((a, b) => b.average - a.average);
    }

    get classAverage() {
        let total = 0;
        let count = 0;
        for (const scores of this.#scores.values()) {
            total += scores.reduce((sum, s) => sum + s, 0);
            count += scores.length;
        }
        return count === 0 ? 0 : total / count;
    }

    static gradeFromScore(score) {
        if (score >= 85) return "A";
        if (score >= 70) return "B";
        if (score >= 55) return "C";
        if (score >= 40) return "D";
        return "E";
    }
}

// Test:
let tracker = new ScoreTracker();
tracker.addScore("Andi", 85);
tracker.addScore("Andi", 90);
tracker.addScore("Budi", 75);
tracker.addScore("Budi", 80);
tracker.addScore("Citra", 95);
tracker.addScore("Citra", 88);

console.log(tracker.getAverage("Andi"));      // 87.5
console.log(tracker.getHighest("Citra"));     // 95
console.log(tracker.leaderboard);
// [{ name: "Citra", average: 91.5, ... }, { name: "Andi", ... }, { name: "Budi", ... }]
console.log(tracker.classAverage);            // 85.5
console.log(ScoreTracker.gradeFromScore(87)); // "A"
