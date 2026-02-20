// ## ADVANCED — REAL-WORLD SYSTEMS

// ---

// ### SOAL 11: E-Commerce Product System
// **Hard | 12 menit**

class Product {
    #price;
    #discount;

    constructor(id, name, category, price) {
        this.id = id;
        this.name = name;
        this.category = category;
        this.#price = price;
        this.#discount = 0;
    }

    applyDiscount(percent) {
        if (percent > 50) {
            console.log("Diskon maksimal 50%!");
            return;
        }
        this.#discount = percent;
        console.log(`Diskon ${percent}% diterapkan pada "${this.name}"`);
    }

    get finalPrice() {
        return this.#price * (1 - this.#discount / 100);
    }

    get _rawPrice() {
        return this.#price;
    }

    info() {
        return `[${this.category}] ${this.name} | Harga: Rp${this.finalPrice.toLocaleString("id-ID")}`;
    }
}

class DigitalProduct extends Product {
    constructor(id, name, category, price, fileSize, format, downloadLink) {
        super(id, name, category, price);
        this.fileSize = fileSize;
        this.format = format;
        this.downloadLink = downloadLink;
    }

    generateDownloadLink() {
        return `${this.downloadLink}?token=${Date.now()}`;
    }

    info() {
        return `${super.info()} | File: ${this.fileSize}MB (${this.format}) | Download: ${this.downloadLink}`;
    }
}

class PhysicalProduct extends Product {
    #shippingCost;

    constructor(id, name, category, price, weight, dimensions) {
        super(id, name, category, price);
        this.weight = weight;
        this.dimensions = dimensions;
        this.#shippingCost = 0;
    }

    calculateShipping(distance) {
        this.#shippingCost = this.weight * distance * 500;
        return this.#shippingCost;
    }

    get totalPrice() {
        return this.finalPrice + this.#shippingCost;
    }

    info() {
        return `${super.info()} | Berat: ${this.weight}kg | Ongkir: Rp${this.#shippingCost.toLocaleString("id-ID")}`;
    }
}

class BundleProduct extends Product {
    #products;

    constructor(id, name, category, bundleDiscount = 10) {
        super(id, name, category, 0);
        this.#products = [];
        this.bundleDiscount = bundleDiscount;
    }

    addProduct(product) {
        this.#products.push(product);
    }

    get finalPrice() {
        const total = this.#products.reduce((sum, p) => sum + p.finalPrice, 0);
        return total * (1 - this.bundleDiscount / 100);
    }

    get productCount() {
        return this.#products.length;
    }

    info() {
        const list = this.#products.map(p => `  - ${p.name}`).join("\n");
        return `[Bundle] ${this.name} | Total: Rp${this.finalPrice.toLocaleString("id-ID")} (diskon ${this.bundleDiscount}%)\n${list}`;
    }
}

// Test:
let digital = new DigitalProduct(1, "JS Guide", "Ebook", 100000, 10, "PDF", "link.com/dl");
let physical = new PhysicalProduct(2, "Laptop Pro", "Electronics", 15000000, 2.5, { l: 35, w: 24, h: 2 });
let bundle = new BundleProduct(3, "Dev Bundle", "Bundle", 15);

digital.applyDiscount(20);
physical.calculateShipping(10);
bundle.addProduct(digital);
bundle.addProduct(physical);

let products = [digital, physical, bundle];
products.forEach(p => console.log(p.info()));

// ---

// ### SOAL 12: Task Management System
// **Hard | 12 menit**

class Task {
    constructor(id, title, description, priority = 3, deadline = null) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.status = "todo";
        this.priority = priority;
        this.deadline = deadline;
    }

    start() {
        this.status = "in-progress";
        console.log(`Task #${this.id} "${this.title}" dimulai.`);
    }

    complete() {
        this.status = "done";
        console.log(`Task #${this.id} "${this.title}" selesai.`);
    }

    get isOverdue() {
        if (!this.deadline) return false;
        return new Date() > new Date(this.deadline) && this.status !== "done";
    }

    toString() {
        return `[${this.status.toUpperCase()}] #${this.id} ${this.title} (Priority: ${this.priority})`;
    }
}

class Bug extends Task {
    constructor(id, title, description, severity, reportedBy) {
        const priorityMap = { critical: 5, high: 4, medium: 3, low: 2 };
        super(id, title, description, priorityMap[severity] || 3);
        this.severity = severity;
        this.reportedBy = reportedBy;
    }

    toString() {
        return `[Bug][${this.severity.toUpperCase()}] ${super.toString()} | Reported by: ${this.reportedBy}`;
    }
}

class Feature extends Task {
    constructor(id, title, description, storyPoints, sprint) {
        super(id, title, description);
        this.storyPoints = storyPoints;
        this.sprint = sprint;
    }

    toString() {
        return `[Feature] ${super.toString()} | SP: ${this.storyPoints} | ${this.sprint}`;
    }
}

class TaskBoard {
    #tasks;

    constructor() {
        this.#tasks = new Map();
    }

    addTask(task) {
        this.#tasks.set(task.id, task);
    }

    moveTask(id, newStatus) {
        const task = this.#tasks.get(id);
        if (!task) {
            console.log(`Task #${id} tidak ditemukan.`);
            return;
        }
        task.status = newStatus;
        console.log(`Task #${id} dipindahkan ke "${newStatus}"`);
    }

    get todoTasks() {
        return [...this.#tasks.values()].filter(t => t.status === "todo");
    }

    get inProgressTasks() {
        return [...this.#tasks.values()].filter(t => t.status === "in-progress");
    }

    get doneTasks() {
        return [...this.#tasks.values()].filter(t => t.status === "done");
    }

    get summary() {
        return {
            todo: this.todoTasks.length,
            inProgress: this.inProgressTasks.length,
            done: this.doneTasks.length
        };
    }

    getByPriority() {
        return [...this.#tasks.values()].sort((a, b) => b.priority - a.priority);
    }

    getBugs() {
        return [...this.#tasks.values()].filter(t => t instanceof Bug);
    }

    getFeatures() {
        return [...this.#tasks.values()].filter(t => t instanceof Feature);
    }
}

// Test:
let board = new TaskBoard();
board.addTask(new Bug(1, "Login gagal", "User tidak bisa login", "critical", "QA Team"));
board.addTask(new Feature(2, "Dark Mode", "Tambah dark mode", 5, "Sprint 3"));
board.addTask(new Bug(3, "Typo di footer", "Ada typo", "low", "User"));
board.addTask(new Feature(4, "Export PDF", "Export laporan ke PDF", 8, "Sprint 4"));

board.moveTask(1, "in-progress");
board.moveTask(3, "done");

console.log(board.summary);
// { todo: 2, inProgress: 1, done: 1 }

console.log("--- Bugs ---");
board.getBugs().forEach(t => console.log(t.toString()));

console.log("--- By Priority ---");
board.getByPriority().forEach(t => console.log(t.toString()));
