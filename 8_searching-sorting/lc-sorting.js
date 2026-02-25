// ## CORE — SORTING ALGORITHMS & BINARY SEARCH

// ---

// ### SOAL 5: Implementasi Bubble Sort
// **Medium | 7 menit**

function bubbleSort(arr) {
    let n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        let swapped = false;
        for (let j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                swapped = true;
            }
        }
        if (!swapped) break; // early exit
    }
    return arr;
}

function bubbleSortDesc(arr) {
    let n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        let swapped = false;
        for (let j = 0; j < n - 1 - i; j++) {
            if (arr[j] < arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                swapped = true;
            }
        }
        if (!swapped) break;
    }
    return arr;
}

function bubbleSortBy(arr, key) {
    let n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        let swapped = false;
        for (let j = 0; j < n - 1 - i; j++) {
            if (arr[j][key] > arr[j + 1][key]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                swapped = true;
            }
        }
        if (!swapped) break;
    }
    return arr;
}

// Test:
let nums1 = [64, 34, 25, 12, 22, 11, 90];
console.log(bubbleSort(nums1));     // [11, 12, 22, 25, 34, 64, 90]

let nums2 = [64, 34, 25, 12, 22, 11, 90];
console.log(bubbleSortDesc(nums2)); // [90, 64, 34, 25, 22, 12, 11]

let people = [
    { name: "Citra", age: 25 },
    { name: "Andi", age: 30 },
    { name: "Budi", age: 22 }
];
console.log(bubbleSortBy(people, "age").map(p => `${p.name}(${p.age})`));
// ["Budi(22)", "Citra(25)", "Andi(30)"]

let alreadySorted = [1, 2, 3, 4, 5];
console.log(bubbleSort(alreadySorted)); // [1, 2, 3, 4, 5]

// ---

// ### SOAL 6: Implementasi Selection Sort
// **Medium | 7 menit**

function selectionSort(arr) {
    let n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        let minIndex = i;
        for (let j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIndex]) minIndex = j;
        }
        if (minIndex !== i) {
            [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
        }
    }
    return arr;
}

function selectionSortDesc(arr) {
    let n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        let maxIndex = i;
        for (let j = i + 1; j < n; j++) {
            if (arr[j] > arr[maxIndex]) maxIndex = j;
        }
        if (maxIndex !== i) {
            [arr[i], arr[maxIndex]] = [arr[maxIndex], arr[i]];
        }
    }
    return arr;
}

function selectionSortCount(arr) {
    let n = arr.length;
    let swaps = 0;
    let sorted = [...arr]; // copy agar tidak ubah asli

    for (let i = 0; i < n - 1; i++) {
        let minIndex = i;
        for (let j = i + 1; j < n; j++) {
            if (sorted[j] < sorted[minIndex]) minIndex = j;
        }
        if (minIndex !== i) {
            [sorted[i], sorted[minIndex]] = [sorted[minIndex], sorted[i]];
            swaps++;
        }
    }
    return { sorted, swaps };
}

// Test:
let a1 = [64, 25, 12, 22, 11];
console.log(selectionSort(a1));     // [11, 12, 22, 25, 64]

let a2 = [64, 25, 12, 22, 11];
console.log(selectionSortDesc(a2)); // [64, 25, 22, 12, 11]

let a3 = [64, 25, 12, 22, 11];
console.log(selectionSortCount(a3));
// { sorted: [11, 12, 22, 25, 64], swaps: 4 }

let a4 = [1, 2, 3, 4, 5];
console.log(selectionSortCount(a4));
// { sorted: [1, 2, 3, 4, 5], swaps: 0 }

// ---

// ### SOAL 7: Implementasi Insertion Sort
// **Medium | 7 menit**

function insertionSort(arr) {
    let n = arr.length;
    for (let i = 1; i < n; i++) {
        let key = arr[i];
        let j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
    return arr;
}

function insertionSortStrings(arr) {
    let n = arr.length;
    for (let i = 1; i < n; i++) {
        let key = arr[i];
        let j = i - 1;
        while (j >= 0 && arr[j].localeCompare(key) > 0) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
    return arr;
}

function insertionSortObjects(arr, compareFn) {
    let n = arr.length;
    for (let i = 1; i < n; i++) {
        let key = arr[i];
        let j = i - 1;
        while (j >= 0 && compareFn(arr[j], key) > 0) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
    return arr;
}

// Test:
let nums = [12, 11, 13, 5, 6];
console.log(insertionSort(nums)); // [5, 6, 11, 12, 13]

let words = ["banana", "Apple", "cherry", "Date"];
console.log(insertionSortStrings(words)); // ["Apple", "banana", "cherry", "Date"]

let students = [
    { name: "Citra", gpa: 3.2 },
    { name: "Andi", gpa: 3.8 },
    { name: "Budi", gpa: 3.5 }
];
let sortedStudents = insertionSortObjects([...students], (a, b) => b.gpa - a.gpa);
console.log(sortedStudents.map(s => `${s.name}:${s.gpa}`));
// ["Andi:3.8", "Budi:3.5", "Citra:3.2"]

// ---

// ### SOAL 8: Binary Search
// **Medium | 8 menit**

function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) return mid;
        else if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

function binarySearchFirst(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    let result = -1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) {
            result = mid;
            right = mid - 1; // Terus cari ke kiri untuk yang pertama
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return result;
}

function binarySearchInsertPosition(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) return mid;
        else if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return left; // Posisi insert jika tidak ditemukan
}

// Test:
let s1 = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
console.log(binarySearch(s1, 7));   // 3
console.log(binarySearch(s1, 13));  // 6
console.log(binarySearch(s1, 4));   // -1

let withDups = [1, 2, 2, 2, 3, 4, 4, 5];
console.log(binarySearchFirst(withDups, 2)); // 1
console.log(binarySearchFirst(withDups, 4)); // 5

let positions = [1, 3, 5, 7, 9];
console.log(binarySearchInsertPosition(positions, 4));  // 2
console.log(binarySearchInsertPosition(positions, 5));  // 2
console.log(binarySearchInsertPosition(positions, 0));  // 0
console.log(binarySearchInsertPosition(positions, 10)); // 5

// ---

// ### SOAL 9: Sort + Search - Leaderboard System
// **Medium | 8 menit**

class Leaderboard {
    #players;

    constructor() {
        this.#players = new Map(); // name -> score
    }

    addPlayer(name, score) {
        const existing = this.#players.get(name);
        if (existing === undefined || score > existing) {
            this.#players.set(name, score);
        }
    }

    getRanking() {
        return [...this.#players.entries()]
            .map(([name, score]) => ({ name, score }))
            .sort((a, b) => b.score - a.score)
            .map((player, index) => ({ rank: index + 1, ...player }));
    }

    getTopN(n) {
        return this.getRanking().slice(0, n);
    }

    findPlayer(name) {
        const ranking = this.getRanking();
        return ranking.find(p => p.name === name) || null;
    }

    getPlayerRank(name) {
        const player = this.findPlayer(name);
        return player ? player.rank : -1;
    }

    getScoreForRank(rank) {
        const ranking = this.getRanking();
        return ranking[rank - 1]?.score ?? null;
    }

    get totalPlayers() {
        return this.#players.size;
    }
}

// Test:
let board = new Leaderboard();
board.addPlayer("Andi", 1500);
board.addPlayer("Budi", 2300);
board.addPlayer("Citra", 1800);
board.addPlayer("Deni", 2100);
board.addPlayer("Andi", 1200);  // Tidak update, 1200 < 1500
board.addPlayer("Budi", 2500);  // Update! 2500 > 2300

console.log(board.totalPlayers); // 4

let ranking = board.getRanking();
console.log(ranking);
// [ { rank: 1, name: "Budi", score: 2500 }, ... ]

console.log(board.getTopN(2).map(p => p.name));     // ["Budi", "Deni"]
console.log(board.getPlayerRank("Citra"));           // 3
console.log(board.getPlayerRank("Zara"));            // -1
console.log(board.getScoreForRank(1));               // 2500

// ---

// ### SOAL 10: Sort Stabil - Multi Sort
// **Medium | 7 menit**

function multiSort(arr, sortKeys) {
    return [...arr].sort((a, b) => {
        for (let { key, order } of sortKeys) {
            let valA = a[key];
            let valB = b[key];
            let cmp;

            if (typeof valA === "string") {
                cmp = valA.localeCompare(valB);
            } else {
                cmp = valA - valB;
            }

            if (order === "desc") cmp = -cmp;
            if (cmp !== 0) return cmp;
        }
        return 0;
    });
}

function groupAndSort(arr, groupKey, sortKey) {
    const groups = {};
    for (let item of arr) {
        const key = item[groupKey];
        if (!groups[key]) groups[key] = [];
        groups[key].push(item);
    }
    for (let key in groups) {
        groups[key].sort((a, b) => a[sortKey] - b[sortKey]);
    }
    return groups;
}

// Test:
let employees = [
    { name: "Andi", department: "Engineering", salary: 12000000 },
    { name: "Budi", department: "Marketing", salary: 8000000 },
    { name: "Citra", department: "Engineering", salary: 15000000 },
    { name: "Deni", department: "Marketing", salary: 9500000 },
    { name: "Eva", department: "Engineering", salary: 12000000 },
    { name: "Fajar", department: "HR", salary: 7000000 }
];

let sorted = multiSort(employees, [
    { key: "department", order: "asc" },
    { key: "salary", order: "desc" }
]);
console.log(sorted.map(e => `${e.department} - ${e.name}: ${e.salary}`));
// Engineering - Citra, Andi, Eva; HR - Fajar; Marketing - Deni, Budi

let grouped = groupAndSort(employees, "department", "salary");
console.log(Object.keys(grouped).sort()); // ["Engineering", "HR", "Marketing"]
console.log(grouped["Engineering"].map(e => e.name)); // dari gaji terendah: Andi/Eva, Citra
