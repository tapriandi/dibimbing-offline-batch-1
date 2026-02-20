# Object-Oriented Programming (OOP) with Classes in JavaScript
Batch 1 | Bootcamp Full Stack Web Developer

---

## Agenda Kita Hari Ini

- Intro OOP & Kenapa OOP? (10 menit)
- Class – Dasar (30 menit)
- Encapsulation (25 menit)
- Inheritance (30 menit)
- Polymorphism (20 menit)
- Abstraction (15 menit)
- Praktik & Exercise (20 menit)

---

## Kenapa OOP?

---

### Dari Procedural ke Object-Oriented

```javascript
// PROCEDURAL: Data dan logika terpisah
let playerName = "Andi";
let playerHealth = 100;
let playerDamage = 25;

function attack(targetHealth, damage) {
    return targetHealth - damage;
}

// Bagaimana jika ada 50 player?
// 50 variabel nama, 50 variabel health, 50 variabel damage...

// OOP: Data dan logika dibungkus jadi satu
class Player {
    constructor(name, health, damage) {
        this.name = name;
        this.health = health;
        this.damage = damage;
    }

    attack(target) {
        target.health -= this.damage;
        console.log(`${this.name} attacks ${target.name}!`);
    }
}

let player1 = new Player("Andi", 100, 25);
let player2 = new Player("Budi", 100, 30);
player1.attack(player2); // Mudah, terstruktur!
```

---

## Pilar OOP

---

### OOP - Fondasi Object-Oriented Programming

```
4 PILAR OOP

ENCAPSULATION
  Membungkus data + method, sembunyikan detail

INHERITANCE
  Mewariskan sifat dari parent ke child

POLYMORPHISM
  Satu method, beda perilaku di tiap class

ABSTRACTION
  Sembunyikan kompleksitas, tampilkan yang penting
```

**Analogi:** Mobil adalah contoh sempurna OOP. Kamu cukup tau cara pakai stir, gas, rem (abstraction). Mesin tersembunyi di dalam (encapsulation). Mobil sport dan truk punya cara jalan berbeda (polymorphism). Semua mobil mewarisi sifat dasar kendaraan (inheritance).

---

## Apa itu Class?

---

### Blueprint untuk Membuat Object

```javascript
// CLASS = Blueprint / Cetakan
// OBJECT = Hasil cetakan (Instance)

// Analoginya:
// Class  = Cetakan kue
// Object = Kue yang sudah jadi

class Mahasiswa {
    // Constructor: dipanggil saat membuat object baru
    constructor(nama, jurusan, semester) {
        this.nama = nama;         // Property
        this.jurusan = jurusan;   // Property
        this.semester = semester; // Property
    }

    // Method: fungsi yang dimiliki object
    perkenalan() {
        return `Halo, saya ${this.nama} dari ${this.jurusan} semester ${this.semester}`;
    }
}

// Membuat object dari class (instance)
let mhs1 = new Mahasiswa("Andi", "Informatika", 5);
let mhs2 = new Mahasiswa("Budi", "Sistem Informasi", 3);

console.log(mhs1.perkenalan());
// "Halo, saya Andi dari Informatika semester 5"
```

---

### Anatomy of a Class - Bagian-Bagian Class

```javascript
class NamaClass {
    // 1. CONSTRUCTOR - Inisialisasi object
    constructor(param1, param2) {
        this.property1 = param1;
        this.property2 = param2;
    }

    // 2. METHOD - Aksi yang bisa dilakukan object
    method1() {
        return this.property1;
    }

    method2(param) {
        this.property2 = param;
    }

    // 3. GETTER - Akses property seperti membaca data
    get info() {
        return `${this.property1} - ${this.property2}`;
    }

    // 4. SETTER - Set property dengan validasi
    set property1(value) {
        if (value) this._property1 = value;
    }

    // 5. STATIC METHOD - Milik class, bukan instance
    static helper() {
        return "Ini milik class, bukan object";
    }
}
```

---

### Constructor & Properties - Membuat Object dengan Data Awal

```javascript
class BankAccount {
    constructor(owner, initialBalance = 0) {
        this.owner = owner;
        this.balance = initialBalance;
        this.transactions = [];       // Default: array kosong
        this.createdAt = new Date();  // Auto-generate
    }
}

// Membuat instance
let akun1 = new BankAccount("Andi", 1000000);
let akun2 = new BankAccount("Budi"); // balance = 0 (default)

console.log(akun1.owner);   // "Andi"
console.log(akun1.balance); // 1000000
console.log(akun2.balance); // 0
```

---

### Methods - Aksi yang Bisa Dilakukan Object

```javascript
class BankAccount {
    constructor(owner, balance = 0) {
        this.owner = owner;
        this.balance = balance;
        this.transactions = [];
    }

    // Method: deposit
    deposit(amount) {
        if (amount <= 0) {
            console.log("Jumlah harus positif!");
            return;
        }
        this.balance += amount;
        this.transactions.push({ type: "deposit", amount, date: new Date() });
        console.log(`Deposit Rp${amount.toLocaleString()} berhasil.`);
    }

    // Method: withdraw
    withdraw(amount) {
        if (amount > this.balance) {
            console.log("Saldo tidak cukup!");
            return;
        }
        this.balance -= amount;
        this.transactions.push({ type: "withdraw", amount, date: new Date() });
        console.log(`Withdraw Rp${amount.toLocaleString()} berhasil.`);
    }

    // Method: cek saldo
    getBalance() {
        return `Saldo ${this.owner}: Rp${this.balance.toLocaleString()}`;
    }
}

let akun = new BankAccount("Andi", 5000000);
akun.deposit(1000000);   // "Deposit Rp1,000,000 berhasil."
akun.withdraw(2000000);  // "Withdraw Rp2,000,000 berhasil."
console.log(akun.getBalance()); // "Saldo Andi: Rp4,000,000"
```

---

### Getter & Setter - Akses dan Validasi Property

```javascript
class Product {
    constructor(nama, harga) {
        this.nama = nama;
        this._harga = harga;  // Convention: _ untuk "private"
    }

    // GETTER: Akses seperti property, bukan method
    get harga() {
        return `Rp${this._harga.toLocaleString()}`;
    }

    get hargaRaw() {
        return this._harga;
    }

    // SETTER: Set dengan validasi
    set harga(value) {
        if (value < 0) {
            console.log("Harga tidak boleh negatif!");
            return;
        }
        this._harga = value;
    }
}

let item = new Product("Laptop", 15000000);

// Getter dipanggil TANPA () - seperti property
console.log(item.harga);    // "Rp15,000,000"
console.log(item.hargaRaw); // 15000000

// Setter dipanggil dengan assignment
item.harga = 16000000;
console.log(item.harga);    // "Rp16,000,000"

item.harga = -5000;         // "Harga tidak boleh negatif!"
console.log(item.harga);    // "Rp16,000,000" (tidak berubah)
```

---

### Static Methods - Method Milik Class, Bukan Instance

```javascript
class MathHelper {
    // Static method: dipanggil dari CLASS, bukan object
    static celsiusToFahrenheit(celsius) {
        return (celsius * 9/5) + 32;
    }

    static fahrenheitToCelsius(fahrenheit) {
        return (fahrenheit - 32) * 5/9;
    }

    static randomBetween(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}

// Panggil dari class langsung
console.log(MathHelper.celsiusToFahrenheit(100)); // 212
console.log(MathHelper.randomBetween(1, 10));      // random 1-10

// Tidak bisa dari instance
// let math = new MathHelper();
// math.celsiusToFahrenheit(100); // Error

// Contoh real: Math.max(), Math.random(), Array.from()
// Semua itu static methods!
```

**Kapan pakai static?** Ketika method tidak perlu akses ke `this` (data instance).

---

### Studi Kasus: Todo App

```javascript
class TodoList {
    constructor(owner) {
        this.owner = owner;
        this.todos = [];
        this.nextId = 1;
    }

    add(text) {
        let todo = { id: this.nextId++, text, done: false, createdAt: new Date() };
        this.todos.push(todo);
        return todo;
    }

    toggle(id) {
        let todo = this.todos.find(t => t.id === id);
        if (todo) todo.done = !todo.done;
        return todo;
    }

    remove(id) {
        this.todos = this.todos.filter(t => t.id !== id);
    }

    get pending() {
        return this.todos.filter(t => !t.done);
    }

    get completed() {
        return this.todos.filter(t => t.done);
    }

    get summary() {
        return `${this.owner}: ${this.completed.length}/${this.todos.length} selesai`;
    }
}

let myTodos = new TodoList("Andi");
myTodos.add("Belajar OOP");
myTodos.add("Buat project");
myTodos.toggle(1);
console.log(myTodos.summary); // "Andi: 1/2 selesai"
```

---

### Mini Quiz - Predict the Output!

```javascript
let x = 1;

function test() {
    console.log(x); // Output 1: ???
    let x = 2;
    console.log(x); // Output 2: ???
}

test();
console.log(x);    // Output 3: ???
```

**Jawaban:**
- Output 1: ReferenceError (TDZ - let x sudah di-hoist dalam function scope)
- Output 2: (tidak tercapai karena error di atas)
- Output 3: (tidak tercapai)

---

## ENCAPSULATION

---

### Apa itu Encapsulation? - Membungkus Data & Menyembunyikan Detail

```
ENCAPSULATION = Bungkus + Lindungi

Analogi: ATM
  Kamu bisa: cek saldo, tarik uang, setor uang
  Kamu TIDAK bisa: akses brankas langsung

Data tersembunyi di dalam, diakses melalui method
yang sudah ditentukan (interface).
```

**Tujuan:**
- Melindungi data dari perubahan yang tidak sah
- Mengontrol cara data diakses dan diubah
- Mencegah bug dari modifikasi langsung

---

### Private Fields (#) - Data Tersembunyi

```javascript
class User {
    // Private fields: hanya bisa diakses dari dalam class
    #password;
    #loginAttempts = 0;

    constructor(username, password) {
        this.username = username;  // Public
        this.#password = password; // Private
    }

    // Public method: satu-satunya cara akses data private
    login(inputPassword) {
        if (this.#loginAttempts >= 3) {
            return "Akun terkunci! Terlalu banyak percobaan.";
        }

        if (inputPassword === this.#password) {
            this.#loginAttempts = 0;
            return `Welcome, ${this.username}!`;
        } else {
            this.#loginAttempts++;
            return `Password salah! Sisa percobaan: ${3 - this.#loginAttempts}`;
        }
    }

    changePassword(oldPass, newPass) {
        if (oldPass !== this.#password) {
            return "Password lama salah!";
        }
        if (newPass.length < 6) {
            return "Password baru minimal 6 karakter!";
        }
        this.#password = newPass;
        return "Password berhasil diubah!";
    }
}

let user = new User("andi123", "rahasia");

console.log(user.username);      // "andi123" - Public
// console.log(user.#password);  // SyntaxError: Private field

console.log(user.login("salah"));   // "Password salah! Sisa: 2"
console.log(user.login("rahasia")); // "Welcome, andi123!"
```

---

## INHERITANCE

---

### Apa itu Inheritance? - Mewariskan Sifat dari Parent ke Child

```
INHERITANCE = Pewarisan

Analogi: Keluarga
  Parent (Ayah): punya mata, hidung, mulut
  Child (Anak):  mewarisi semua + punya ciri khas

         Animal          <- Parent/Super class
          name
          eat()
          sleep()
            |
      ------+------
      |            |
     Dog          Cat    <- Child/Sub class
    bark()       meow()
```

**Manfaat:** Reuse code, tidak perlu menulis ulang dari awal.

---

### Membuat Class Turunan

```javascript
// PARENT CLASS
class Animal {
    constructor(name, sound) {
        this.name = name;
        this.sound = sound;
    }

    speak() {
        return `${this.name} says ${this.sound}!`;
    }

    eat(food) {
        return `${this.name} eats ${food}`;
    }
}

// CHILD CLASS - extends dari Animal
class Dog extends Animal {
    constructor(name, breed) {
        super(name, "Woof");  // Panggil constructor parent
        this.breed = breed;   // Property tambahan
    }

    // Method tambahan (hanya milik Dog)
    fetch(item) {
        return `${this.name} fetches the ${item}!`;
    }
}

class Cat extends Animal {
    constructor(name, indoor) {
        super(name, "Meow");
        this.indoor = indoor;
    }

    purr() {
        return `${this.name} purrs...`;
    }
}

let dog = new Dog("Rex", "Golden Retriever");
console.log(dog.speak());         // "Rex says Woof!" <- inherited
console.log(dog.eat("bone"));     // "Rex eats bone" <- inherited
console.log(dog.fetch("ball"));   // "Rex fetches the ball!" <- own method
console.log(dog.breed);           // "Golden Retriever" <- own property

let cat = new Cat("Milo", true);
console.log(cat.speak());  // "Milo says Meow!"
console.log(cat.purr());   // "Milo purrs..."
```

---

### super Keyword - Memanggil Parent dari Child

```javascript
class Vehicle {
    constructor(brand, year) {
        this.brand = brand;
        this.year = year;
        this.isRunning = false;
    }

    start() {
        this.isRunning = true;
        return `${this.brand} engine started.`;
    }

    stop() {
        this.isRunning = false;
        return `${this.brand} engine stopped.`;
    }

    info() {
        return `${this.brand} (${this.year})`;
    }
}

class ElectricCar extends Vehicle {
    constructor(brand, year, batteryCapacity) {
        super(brand, year);              // super() = panggil constructor parent
        this.batteryCapacity = batteryCapacity;
        this.batteryLevel = 100;
    }

    // Override parent method + tambahkan behavior
    start() {
        let parentMessage = super.start(); // super.method() = panggil method parent
        return `${parentMessage} [Silent mode - Electric]`;
    }

    // Override info dengan tambahan
    info() {
        let baseInfo = super.info();
        return `${baseInfo} - Electric, Battery: ${this.batteryLevel}%`;
    }

    charge() {
        this.batteryLevel = 100;
        return `${this.brand} fully charged!`;
    }
}

let tesla = new ElectricCar("Tesla", 2026, "100kWh");
console.log(tesla.start());
// "Tesla engine started. [Silent mode - Electric]"

console.log(tesla.info());
// "Tesla (2026) - Electric, Battery: 100%"

console.log(tesla.stop()); // "Tesla engine stopped." <- inherited as-is
```

---

### Inheritance - Contoh Lengkap: Employee Management System

```javascript
class Employee {
    constructor(id, nama, department, baseSalary) {
        this.id = id;
        this.nama = nama;
        this.department = department;
        this.baseSalary = baseSalary;
    }

    calculateSalary() {
        return this.baseSalary;
    }

    getInfo() {
        return `[${this.id}] ${this.nama} - ${this.department}`;
    }

    toString() {
        return `${this.getInfo()} | Gaji: Rp${this.calculateSalary().toLocaleString()}`;
    }
}

class Manager extends Employee {
    constructor(id, nama, department, baseSalary, teamSize) {
        super(id, nama, department, baseSalary);
        this.teamSize = teamSize;
    }

    // Override: Manager dapat bonus berdasarkan team size
    calculateSalary() {
        let bonus = this.teamSize * 500000;
        return super.calculateSalary() + bonus;
    }

    getInfo() {
        return `${super.getInfo()} [Manager - Team: ${this.teamSize}]`;
    }
}

class Intern extends Employee {
    constructor(id, nama, department, stipend, university) {
        super(id, nama, department, stipend);
        this.university = university;
    }

    getInfo() {
        return `${super.getInfo()} [Intern - ${this.university}]`;
    }
}

let mgr = new Manager("M001", "Andi", "Engineering", 15000000, 8);
let intern = new Intern("I001", "Budi", "Engineering", 3000000, "UI");

console.log(mgr.toString());
// "[M001] Andi - Engineering [Manager - Team: 8] | Gaji: Rp19,000,000"

console.log(intern.toString());
// "[I001] Budi - Engineering [Intern - UI] | Gaji: Rp3,000,000"
```

---

## POLYMORPHISM

---

### Apa itu Polymorphism? - Satu Method, Banyak Bentuk

```
POLYMORPHISM = Banyak Bentuk

Analogi: Tombol "Print"
  Printer biasa  -> print di kertas
  PDF Printer    -> print jadi file PDF
  Screen Print   -> print di layar

Sama-sama "print", tapi PERILAKU BERBEDA!
```

**Polymorphism:** child class bisa **override** method parent dengan implementasi sendiri.

---

### Menimpa Method Parent

```javascript
class Shape {
    constructor(name) {
        this.name = name;
    }

    area() {
        return 0; // Default: tidak punya area
    }

    describe() {
        return `${this.name} - Luas: ${this.area()}`;
    }
}

class Circle extends Shape {
    constructor(radius) {
        super("Lingkaran");
        this.radius = radius;
    }

    // Override area() dengan rumus lingkaran
    area() {
        return Math.PI * this.radius ** 2;
    }
}

class Rectangle extends Shape {
    constructor(width, height) {
        super("Persegi Panjang");
        this.width = width;
        this.height = height;
    }

    // Override area() dengan rumus persegi panjang
    area() {
        return this.width * this.height;
    }
}

class Triangle extends Shape {
    constructor(base, height) {
        super("Segitiga");
        this.base = base;
        this.height = height;
    }

    // Override area() dengan rumus segitiga
    area() {
        return 0.5 * this.base * this.height;
    }
}

// POLYMORPHISM IN ACTION:
let shapes = [
    new Circle(7),
    new Rectangle(5, 10),
    new Triangle(8, 6)
];

// Semua punya method .describe(), tapi hasilnya berbeda!
shapes.forEach(shape => {
    console.log(shape.describe());
});
// "Lingkaran - Luas: 153.93..."
// "Persegi Panjang - Luas: 50"
// "Segitiga - Luas: 24"
```

---

### Payment Processing System

```javascript
class Payment {
    constructor(amount) {
        this.amount = amount;
        this.status = "pending";
    }

    process() {
        throw new Error("Method process() harus diimplementasikan!");
    }

    getReceipt() {
        return `Payment Rp${this.amount.toLocaleString()} - ${this.status}`;
    }
}

class CreditCardPayment extends Payment {
    constructor(amount, cardNumber) {
        super(amount);
        this.cardNumber = cardNumber;
    }

    process() {
        // Simulasi: validasi kartu, charge
        this.status = "completed";
        return `Credit card ***${this.cardNumber.slice(-4)} charged Rp${this.amount.toLocaleString()}`;
    }
}

class BankTransferPayment extends Payment {
    constructor(amount, bankName, accountNumber) {
        super(amount);
        this.bankName = bankName;
        this.accountNumber = accountNumber;
    }

    process() {
        this.status = "waiting_confirmation";
        return `Transfer Rp${this.amount.toLocaleString()} to ${this.bankName} (${this.accountNumber}). Waiting...`;
    }
}

class EWalletPayment extends Payment {
    constructor(amount, walletName, phone) {
        super(amount);
        this.walletName = walletName;
        this.phone = phone;
    }

    process() {
        this.status = "completed";
        return `${this.walletName} payment Rp${this.amount.toLocaleString()} from ${this.phone} completed!`;
    }
}

// POLYMORPHISM: Semua punya process(), tapi beda cara
let payments = [
    new CreditCardPayment(500000, "4111222233334444"),
    new BankTransferPayment(1000000, "BCA", "1234567890"),
    new EWalletPayment(150000, "GoPay", "08123456789")
];

payments.forEach(payment => {
    console.log(payment.process());
    console.log(payment.getReceipt());
    console.log("---");
});
```

---

## ABSTRACTION

---

### Apa itu Abstraction? - Sembunyikan Kompleksitas, Tampilkan yang Penting

```
ABSTRACTION = Penyederhanaan

Analogi: Remote TV
  Yang kamu lihat: tombol power, volume, channel
  Yang tersembunyi: rangkaian elektronik, sinyal IR

User hanya perlu tau CARA PAKAI,
tidak perlu tau CARA KERJA di dalam.
```

**Di JavaScript:** Abstraction dicapai dengan kombinasi encapsulation (private methods) + interface yang simpel (public methods).

---

### Abstract Class Pattern

```javascript
class Database {
    constructor(connectionString) {
        if (new.target === Database) {
            throw new Error("Database adalah abstract class, tidak bisa di-instantiate langsung!");
        }
        this.connectionString = connectionString;
        this.isConnected = false;
    }

    // "Abstract" methods - HARUS di-override oleh child
    connect() {
        throw new Error("Method connect() harus diimplementasikan!");
    }

    query(sql) {
        throw new Error("Method query() harus diimplementasikan!");
    }

    disconnect() {
        throw new Error("Method disconnect() harus diimplementasikan!");
    }

    // Concrete method - sudah ada implementasinya
    execute(sql) {
        if (!this.isConnected) {
            this.connect();
        }
        let result = this.query(sql);
        return result;
    }
}

class MySQLDatabase extends Database {
    connect() {
        console.log(`Connecting to MySQL: ${this.connectionString}`);
        this.isConnected = true;
    }

    query(sql) {
        console.log(`[MySQL] Executing: ${sql}`);
        return { rows: [], affectedRows: 0 };
    }

    disconnect() {
        console.log("MySQL connection closed.");
        this.isConnected = false;
    }
}

class MongoDatabase extends Database {
    connect() {
        console.log(`Connecting to MongoDB: ${this.connectionString}`);
        this.isConnected = true;
    }

    query(sql) {
        console.log(`[MongoDB] Executing: ${sql}`);
        return { documents: [] };
    }

    disconnect() {
        console.log("MongoDB connection closed.");
        this.isConnected = false;
    }
}

// Tidak bisa instantiate abstract class
// let db = new Database("test"); // Error!

// Instantiate concrete class
let mysql = new MySQLDatabase("localhost:3306/mydb");
mysql.execute("SELECT * FROM users");
// "Connecting to MySQL: localhost:3306/mydb"
// "[MySQL] Executing: SELECT * FROM users"
```

---

## Rangkuman 4 Pilar OOP - Summary

```
CLASS
  |-- Blueprint untuk membuat object
  |-- constructor, methods, getter/setter, static

ENCAPSULATION
  |-- Private fields: #property, #method()
  |-- Data hanya diakses via public methods
  |-- Melindungi data dari perubahan tidak sah

INHERITANCE (extends + super)
  |-- Child mewarisi semua dari Parent
  |-- super() untuk panggil constructor parent
  |-- super.method() untuk panggil method parent
  |-- Method bisa di-override

POLYMORPHISM
  |-- Method yang sama, perilaku berbeda
  |-- Method overriding di child class
  |-- Satu interface, banyak implementasi

ABSTRACTION
  |-- Sembunyikan kompleksitas
  |-- Tampilkan interface sederhana
  |-- Private methods untuk internal logic
  |-- Abstract class pattern: throw Error
```

---

## Exercise - Practice Time!

```javascript
// Buat class hierarchy untuk toko online:

// 1. Class Product (parent)
//    - Properties: id, nama, harga, stok
//    - Methods: getInfo(), isAvailable(), sell(qty)

// 2. Class DigitalProduct extends Product
//    - Extra: fileSize, downloadLink
//    - Override sell(): tidak kurangi stok (unlimited)

// 3. Class PhysicalProduct extends Product
//    - Extra: weight, shippingCost
//    - Override getInfo(): tambahkan weight info
//    - New method: calculateTotal(qty)

// Test:
// let ebook = new DigitalProduct(1, "JavaScript Guide", 50000, 999, "10MB", "link.com/dl");
// let laptop = new PhysicalProduct(2, "Laptop Pro", 15000000, 10, 2.5, 50000);
```

---

## Agenda Kita Hari Ini (Completed)

- Intro OOP & Kenapa OOP? (10 menit) ✓
- Class – Dasar (30 menit) ✓
- Encapsulation (25 menit) ✓
- Inheritance (30 menit) ✓
- Polymorphism (20 menit) ✓
- Abstraction (15 menit) ✓
- Praktik & Exercise (20 menit) ✓

---

## Ada Pertanyaan?

---

## Terima Kasih.
