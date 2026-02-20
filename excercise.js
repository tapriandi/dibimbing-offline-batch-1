// Exercise: Class Hierarchy untuk Toko Online

// 1. Class Product (parent)
//    - Properties: id, nama, harga, stok
//    - Methods: getInfo(), isAvailable(), sell(qty)

class Product {
    constructor(id, nama, harga, stok) {
        this.id = id;
        this.nama = nama;
        this.harga = harga;
        this.stok = stok;
    }

    getInfo() {
        return `[${this.id}] ${this.nama} | Harga: Rp${this.harga.toLocaleString("id-ID")} | Stok: ${this.stok}`;
    }

    isAvailable() {
        return this.stok > 0;
    }

    sell(qty) {
        if (!this.isAvailable() || qty > this.stok) {
            console.log(`Stok "${this.nama}" tidak cukup!`);
            return false;
        }
        this.stok -= qty;
        console.log(`Berhasil menjual ${qty}x "${this.nama}"`);
        return true;
    }
}

// 2. Class DigitalProduct extends Product
//    - Extra: fileSize, downloadLink
//    - Override sell(): tidak kurangi stok (unlimited)

class DigitalProduct extends Product {
    constructor(id, nama, harga, stok, fileSize, downloadLink) {
        super(id, nama, harga, stok);
        this.fileSize = fileSize;
        this.downloadLink = downloadLink;
    }

    sell(qty) {
        // Digital product tidak kurangi stok
        console.log(`Berhasil membeli ${qty}x "${this.nama}". Link: ${this.downloadLink}`);
        return true;
    }

    getInfo() {
        return `${super.getInfo()} | File: ${this.fileSize} | Download: ${this.downloadLink}`;
    }
}

// 3. Class PhysicalProduct extends Product
//    - Extra: weight, shippingCost
//    - Override getInfo(): tambahkan weight info
//    - New method: calculateTotal(qty)

class PhysicalProduct extends Product {
    constructor(id, nama, harga, stok, weight, shippingCost) {
        super(id, nama, harga, stok);
        this.weight = weight;
        this.shippingCost = shippingCost;
    }

    getInfo() {
        return `${super.getInfo()} | Berat: ${this.weight}kg | Ongkir: Rp${this.shippingCost.toLocaleString("id-ID")}`;
    }

    calculateTotal(qty) {
        return (this.harga * qty) + this.shippingCost;
    }
}

// Test:
let ebook = new DigitalProduct(1, "JavaScript Guide", 50000, 999, "10MB", "link.com/dl");
let laptop = new PhysicalProduct(2, "Laptop Pro", 15000000, 10, 2.5, 50000);

console.log("=== Info Produk ===");
console.log(ebook.getInfo());
console.log(laptop.getInfo());

console.log("\n=== Ketersediaan ===");
console.log(`${ebook.nama} tersedia: ${ebook.isAvailable()}`);
console.log(`${laptop.nama} tersedia: ${laptop.isAvailable()}`);

console.log("\n=== Penjualan ===");
ebook.sell(3);    // tidak kurangi stok
laptop.sell(2);   // kurangi stok

console.log("\n=== Harga Total ===");
console.log(`Total 2x laptop + ongkir: Rp${laptop.calculateTotal(2).toLocaleString("id-ID")}`);

console.log("\n=== Stok Setelah Penjualan ===");
console.log(ebook.getInfo());
console.log(laptop.getInfo());
