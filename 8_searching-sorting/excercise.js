// Exercise: Searching & Sorting Algorithms

// 1. function searchBook(books, query)
//    - Linear search by title (case-insensitive, partial match)
//    - Return array buku yang cocok

function searchBook(books, query) {
    return books.filter(book =>
        book.title.toLowerCase().includes(query.toLowerCase())
    );
}

// 2. function sortBooks(books, by)
//    - Sort by: "title" (A-Z), "year" (terlama ke terbaru), "rating" (tertinggi ke terendah)
//    - Return array buku yang sudah sorted (JANGAN ubah original!)

function sortBooks(books, by) {
    const copy = [...books]; // Salin agar original tidak berubah
    if (by === "title") {
        return copy.sort((a, b) => a.title.localeCompare(b.title));
    } else if (by === "year") {
        return copy.sort((a, b) => a.year - b.year);
    } else if (by === "rating") {
        return copy.sort((a, b) => b.rating - a.rating);
    }
    return copy;
}

// 3. function binarySearchBook(sortedBooks, title)
//    - Binary search untuk exact match by title (case-sensitive)
//    - sortedBooks sudah sorted by title A-Z
//    - Return index atau -1

function binarySearchBook(sortedBooks, title) {
    let left = 0;
    let right = sortedBooks.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);
        if (sortedBooks[mid].title === title) {
            return mid;
        } else if (sortedBooks[mid].title < title) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}

// Test data:
let books = [
    { title: "Clean Code", author: "Robert Martin", year: 2008, rating: 4.7 },
    { title: "JavaScript: The Good Parts", author: "Douglas Crockford", year: 2008, rating: 4.4 },
    { title: "You Don't Know JS", author: "Kyle Simpson", year: 2015, rating: 4.8 },
    { title: "Eloquent JavaScript", author: "Marijn Haverbeke", year: 2018, rating: 4.6 },
    { title: "Design Patterns", author: "Gang of Four", year: 1994, rating: 4.5 }
];

console.log("=== Search ===");
const found = searchBook(books, "javascript");
console.log(found.map(b => b.title));
// ["JavaScript: The Good Parts", "Eloquent JavaScript"]

console.log("\n=== Sort by Rating ===");
const byRating = sortBooks(books, "rating");
console.log(byRating.map(b => `${b.title} (${b.rating})`));
// Dari tertinggi ke terendah

console.log("\n=== Sort by Title (A-Z) ===");
const byTitle = sortBooks(books, "title");
console.log(byTitle.map(b => b.title));
// ["Clean Code", "Design Patterns", "Eloquent JavaScript", ...]

console.log("\n=== Binary Search (exact match, sorted by title) ===");
const sortedByTitle = sortBooks(books, "title");
console.log(binarySearchBook(sortedByTitle, "Clean Code")); // 0
console.log(binarySearchBook(sortedByTitle, "Eloquent JavaScript")); // 2
console.log(binarySearchBook(sortedByTitle, "Nonexistent Book")); // -1

console.log("\n=== Original tidak berubah ===");
console.log(books[0].title); // "Clean Code" - urutan asli terjaga
