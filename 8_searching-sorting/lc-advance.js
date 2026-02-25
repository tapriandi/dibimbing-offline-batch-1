// ## ADVANCED — REAL-WORLD SYSTEMS

// ---

// ### SOAL 11: Inventory Management System
// **Hard | 12 menit**

class InventorySystem {
    #items;

    constructor() {
        this.#items = new Map();
    }

    addItem(id, name, category, price, stock) {
        this.#items.set(id, { id, name, category, price, stock });
    }

    updateStock(id, delta) {
        const item = this.#items.get(id);
        if (!item) {
            console.log(`Item #${id} tidak ditemukan.`);
            return;
        }
        item.stock = Math.max(0, item.stock + delta);
    }

    updatePrice(id, newPrice) {
        const item = this.#items.get(id);
        if (item) item.price = newPrice;
    }

    // --- SEARCHING ---

    findById(id) {
        return this.#items.get(id) || null;
    }

    searchByName(query) {
        return [...this.#items.values()].filter(item =>
            item.name.toLowerCase().includes(query.toLowerCase())
        );
    }

    filterByCategory(category) {
        return [...this.#items.values()].filter(item => item.category === category);
    }

    filterLowStock(threshold = 10) {
        return [...this.#items.values()].filter(item => item.stock <= threshold);
    }

    filterByPriceRange(min, max) {
        return [...this.#items.values()].filter(item =>
            item.price >= min && item.price <= max
        );
    }

    // --- SORTING ---

    getSortedByPrice(order = "asc") {
        return [...this.#items.values()].sort((a, b) =>
            order === "asc" ? a.price - b.price : b.price - a.price
        );
    }

    getSortedByStock(order = "asc") {
        return [...this.#items.values()].sort((a, b) =>
            order === "asc" ? a.stock - b.stock : b.stock - a.stock
        );
    }

    getSortedByName() {
        return [...this.#items.values()].sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    // --- ANALYTICS ---

    getTotalValue() {
        return [...this.#items.values()].reduce((sum, item) =>
            sum + item.price * item.stock, 0
        );
    }

    getMostExpensive(n = 5) {
        return this.getSortedByPrice("desc").slice(0, n);
    }

    getLowStockAlert() {
        return this.filterLowStock(5).sort((a, b) => a.stock - b.stock);
    }

    getReport() {
        const items = [...this.#items.values()];
        const categories = [...new Set(items.map(i => i.category))].sort();
        return {
            totalItems: items.length,
            totalValue: this.getTotalValue(),
            lowStockCount: this.filterLowStock(5).length,
            categories
        };
    }
}

// Test:
let inv = new InventorySystem();
inv.addItem(1, "Laptop Pro", "Electronics", 18000000, 15);
inv.addItem(2, "Mouse Gaming", "Electronics", 450000, 50);
inv.addItem(3, "Kursi Ergonomis", "Furniture", 3500000, 8);
inv.addItem(4, "Meja Standing", "Furniture", 5000000, 3);
inv.addItem(5, "Webcam 4K", "Electronics", 1200000, 4);
inv.addItem(6, "Headset Pro", "Electronics", 2500000, 20);

inv.updateStock(4, -1); // Meja tersisa 2
inv.updatePrice(1, 17000000);

console.log(inv.findById(3)?.name);      // "Kursi Ergonomis"
console.log(inv.searchByName("pro").map(i => i.name)); // ["Laptop Pro", "Headset Pro"]
console.log(inv.filterLowStock(5).map(i => `${i.name}(${i.stock})`));
// ["Meja Standing(2)", "Webcam 4K(4)"]

console.log(inv.getMostExpensive(3).map(i => i.name));
// ["Laptop Pro", "Meja Standing", "Kursi Ergonomis"]

let report = inv.getReport();
console.log(report);
// { totalItems: 6, totalValue: ..., lowStockCount: 2, categories: ["Electronics", "Furniture"] }

// ---

// ### SOAL 12: Data Analytics Pipeline
// **Hard | 12 menit**

class DataPipeline {
    #data;

    constructor(data) {
        this.#data = data;
    }

    // --- SEARCHING ---

    findById(id) {
        return this.#data.find(t => t.id === id) || null;
    }

    searchByProduct(query) {
        return this.#data.filter(t =>
            t.product.toLowerCase().includes(query.toLowerCase())
        );
    }

    filterByRegion(region) {
        return this.#data.filter(t => t.region === region);
    }

    filterByDateRange(startDate, endDate) {
        return this.#data.filter(t =>
            t.date >= startDate && t.date <= endDate
        );
    }

    filterByCategory(category) {
        return this.#data.filter(t => t.category === category);
    }

    // --- ANALYTICS ---

    getTotalRevenue() {
        return this.#data.reduce((sum, t) => sum + t.price * t.qty, 0);
    }

    getAverageOrderValue() {
        if (this.#data.length === 0) return 0;
        return this.getTotalRevenue() / this.#data.length;
    }

    getTopProducts(n = 5) {
        const revenueMap = {};
        for (let t of this.#data) {
            revenueMap[t.product] = (revenueMap[t.product] || 0) + t.price * t.qty;
        }
        return Object.entries(revenueMap)
            .map(([product, revenue]) => ({ product, revenue }))
            .sort((a, b) => b.revenue - a.revenue)
            .slice(0, n);
    }

    getSalesByRegion() {
        const regionMap = {};
        for (let t of this.#data) {
            regionMap[t.region] = (regionMap[t.region] || 0) + t.price * t.qty;
        }
        const sorted = Object.entries(regionMap)
            .sort((a, b) => b[1] - a[1]);
        return Object.fromEntries(sorted);
    }

    getSalesByCategory() {
        const catMap = {};
        for (let t of this.#data) {
            if (!catMap[t.category]) {
                catMap[t.category] = { totalRevenue: 0, totalQty: 0 };
            }
            catMap[t.category].totalRevenue += t.price * t.qty;
            catMap[t.category].totalQty += t.qty;
        }
        return catMap;
    }

    getMonthlyTrend() {
        const monthMap = {};
        for (let t of this.#data) {
            const month = t.date.slice(0, 7); // "YYYY-MM"
            monthMap[month] = (monthMap[month] || 0) + t.price * t.qty;
        }
        return Object.entries(monthMap)
            .map(([month, revenue]) => ({ month, revenue }))
            .sort((a, b) => a.month.localeCompare(b.month));
    }

    getBestSellingDay() {
        const dayMap = {};
        for (let t of this.#data) {
            dayMap[t.date] = (dayMap[t.date] || 0) + t.price * t.qty;
        }
        return Object.entries(dayMap).sort((a, b) => b[1] - a[1])[0]?.[0] || null;
    }
}

// Test:
let transactions = [
    { id: 1, product: "Laptop", category: "Electronics", price: 15000000, qty: 2, date: "2026-01-15", region: "Jakarta" },
    { id: 2, product: "Mouse", category: "Electronics", price: 350000, qty: 10, date: "2026-01-20", region: "Bandung" },
    { id: 3, product: "Kursi", category: "Furniture", price: 2500000, qty: 3, date: "2026-02-05", region: "Jakarta" },
    { id: 4, product: "Laptop", category: "Electronics", price: 15000000, qty: 1, date: "2026-02-10", region: "Surabaya" },
    { id: 5, product: "Meja", category: "Furniture", price: 4000000, qty: 2, date: "2026-02-15", region: "Bandung" },
    { id: 6, product: "Monitor", category: "Electronics", price: 3500000, qty: 5, date: "2026-02-20", region: "Jakarta" }
];

let pipeline = new DataPipeline(transactions);

console.log("Total Revenue:", pipeline.getTotalRevenue().toLocaleString("id-ID"));
// 30M + 3.5M + 7.5M + 15M + 8M + 17.5M = 81.5M

console.log("\nTop Products:");
console.log(pipeline.getTopProducts(3));
// Laptop: 45M, Monitor: 17.5M, Meja: 8M

console.log("\nSales by Region:");
console.log(pipeline.getSalesByRegion());
// Jakarta: ..., Bandung: ..., Surabaya: ...

console.log("\nFebruary transactions:", pipeline.filterByDateRange("2026-02-01", "2026-02-28").length);
// 4

console.log("\nMonthly Trend:");
console.log(pipeline.getMonthlyTrend());
// [{ month: "2026-01", revenue: ... }, { month: "2026-02", revenue: ... }]

console.log("\nBest Selling Day:", pipeline.getBestSellingDay());
// "2026-01-15" (30M dari 2 laptop)
