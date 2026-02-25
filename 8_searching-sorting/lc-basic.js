// ## Warm-up: Searching Basics

// ---

// ### SOAL 1: Linear Search Dasar
// **Easy | 5 menit**

function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) return i;
    }
    return -1;
}

function findAll(arr, target) {
    let results = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) results.push(i);
    }
    return results;
}

function searchObjects(arr, key, value) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i][key] === value) return arr[i];
    }
    return null;
}

// Test:
console.log(linearSearch([5, 3, 8, 1, 9, 3], 3));  // 1
console.log(linearSearch([5, 3, 8, 1, 9, 3], 10)); // -1

console.log(findAll([5, 3, 8, 3, 9, 3], 3)); // [1, 3, 5]
console.log(findAll([1, 2, 3], 10));          // []

let users = [
    { id: 1, name: "Andi", city: "Jakarta" },
    { id: 2, name: "Budi", city: "Bandung" },
    { id: 3, name: "Citra", city: "Jakarta" }
];
console.log(searchObjects(users, "city", "Bandung")); // { id: 2, name: "Budi", ... }
console.log(searchObjects(users, "name", "Deni"));    // null

// ---

// ### SOAL 2: String Search
// **Easy | 5 menit**

function searchExact(arr, query) {
    return arr.filter(item => item.toLowerCase() === query.toLowerCase());
}

function searchPartial(arr, query) {
    return arr.filter(item => item.toLowerCase().includes(query.toLowerCase()));
}

function searchStartsWith(arr, prefix) {
    return arr.filter(item => item.toLowerCase().startsWith(prefix.toLowerCase()));
}

// Test:
let fruits = ["apple", "Apricot", "banana", "blueberry", "AVOCADO", "cherry"];

console.log(searchExact(fruits, "apple"));       // ["apple"]
console.log(searchExact(fruits, "APPLE"));       // ["apple"]

console.log(searchPartial(fruits, "ap"));        // ["apple", "Apricot"]
console.log(searchPartial(fruits, "berry"));     // ["blueberry"]

console.log(searchStartsWith(fruits, "a"));      // ["apple", "Apricot", "AVOCADO"]
console.log(searchStartsWith(fruits, "b"));      // ["banana", "blueberry"]

// ---

// ### SOAL 3: Find Min, Max, dan Index-nya
// **Easy | 5 menit**

class ArrayAnalyzer {
    constructor(arr) {
        this.arr = arr;
    }

    findMin() {
        let minIndex = 0;
        for (let i = 1; i < this.arr.length; i++) {
            if (this.arr[i] < this.arr[minIndex]) minIndex = i;
        }
        return { value: this.arr[minIndex], index: minIndex };
    }

    findMax() {
        let maxIndex = 0;
        for (let i = 1; i < this.arr.length; i++) {
            if (this.arr[i] > this.arr[maxIndex]) maxIndex = i;
        }
        return { value: this.arr[maxIndex], index: maxIndex };
    }

    findKthSmallest(k) {
        const sorted = [...this.arr].sort((a, b) => a - b);
        return sorted[k - 1];
    }

    findKthLargest(k) {
        const sorted = [...this.arr].sort((a, b) => b - a);
        return sorted[k - 1];
    }

    get range() {
        return this.findMax().value - this.findMin().value;
    }
}

// Test:
let analyzer = new ArrayAnalyzer([3, 1, 4, 1, 5, 9, 2, 6]);

console.log(analyzer.findMin());          // { value: 1, index: 1 }
console.log(analyzer.findMax());          // { value: 9, index: 5 }
console.log(analyzer.findKthSmallest(3)); // 2
console.log(analyzer.findKthLargest(2));  // 6
console.log(analyzer.range);             // 8

// ---

// ### SOAL 4: Search dengan Kondisi
// **Medium | 5 menit**

class ProductSearch {
    constructor(products) {
        this.products = products;
    }

    findById(id) {
        return this.products.find(p => p.id === id) || null;
    }

    searchByName(query) {
        return this.products.filter(p =>
            p.name.toLowerCase().includes(query.toLowerCase())
        );
    }

    filterByCategory(category) {
        return this.products.filter(p => p.category === category);
    }

    filterByPriceRange(min, max) {
        return this.products.filter(p => p.price >= min && p.price <= max);
    }

    filterByRating(minRating) {
        return this.products.filter(p => p.rating >= minRating);
    }

    filterInStock() {
        return this.products.filter(p => p.inStock === true);
    }

    advancedSearch({ category, maxPrice, minRating, inStock } = {}) {
        return this.products.filter(p => {
            if (category !== undefined && p.category !== category) return false;
            if (maxPrice !== undefined && p.price > maxPrice) return false;
            if (minRating !== undefined && p.rating < minRating) return false;
            if (inStock !== undefined && p.inStock !== inStock) return false;
            return true;
        });
    }
}

// Test:
let products = [
    { id: 1, name: "Laptop Gaming", price: 20000000, category: "Electronics", rating: 4.8, inStock: true },
    { id: 2, name: "Mouse Wireless", price: 350000, category: "Electronics", rating: 4.5, inStock: true },
    { id: 3, name: "Meja Kerja", price: 1500000, category: "Furniture", rating: 4.3, inStock: false },
    { id: 4, name: "Kursi Gaming", price: 3000000, category: "Furniture", rating: 4.7, inStock: true },
    { id: 5, name: "Headphone BT", price: 800000, category: "Electronics", rating: 4.4, inStock: false },
    { id: 6, name: "Webcam HD", price: 600000, category: "Electronics", rating: 4.6, inStock: true }
];

let ps = new ProductSearch(products);

console.log(ps.findById(3)?.name);                               // "Meja Kerja"
console.log(ps.searchByName("lap").map(p => p.name));            // ["Laptop Gaming"]
console.log(ps.filterByCategory("Furniture").map(p => p.name)); // ["Meja Kerja", "Kursi Gaming"]
console.log(ps.filterByPriceRange(500000, 1000000).map(p => p.name)); // ["Headphone BT", "Webcam HD"]
console.log(ps.filterInStock().length);                          // 4

const result = ps.advancedSearch({ category: "Electronics", maxPrice: 1000000, inStock: true });
console.log(result.map(p => p.name)); // ["Mouse Wireless", "Webcam HD"]
