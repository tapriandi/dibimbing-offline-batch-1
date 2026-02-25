// ## CORE — PROMISE CHAINING & KOMBINASI

// ---

// ### SOAL 5: Promise Chaining
// **Medium | 7 menit**

function authenticate(username, password) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (username === "admin" && password === "1234") {
                resolve({ userId: 1, token: "abc123" });
            } else {
                reject(new Error("Username atau password salah"));
            }
        }, 300);
    });
}

function getUserProfile(userId) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({ id: userId, name: "Admin", role: "admin", credits: 500 });
        }, 200);
    });
}

function getPermissions(role) {
    return new Promise(resolve => {
        setTimeout(() => {
            const perms = {
                admin: ["read", "write", "delete"],
                user: ["read"]
            };
            resolve(perms[role] || []);
        }, 150);
    });
}

function loginFlow(username, password) {
    let savedToken;

    return authenticate(username, password)
        .then(auth => {
            savedToken = auth.token;
            return getUserProfile(auth.userId);
        })
        .then(profile => {
            return getPermissions(profile.role)
                .then(permissions => ({
                    user: profile,
                    permissions,
                    token: savedToken
                }));
        })
        .catch(err => {
            throw err; // Re-throw agar bisa di-catch di luar
        });
}

// Test:
loginFlow("admin", "1234")
    .then(result => {
        console.log("Login sukses!");
        console.log("User:", result.user.name);
        console.log("Permissions:", result.permissions);
        console.log("Token:", result.token);
    })
    .catch(err => console.log("Login gagal:", err.message));

loginFlow("hacker", "wrong")
    .then(result => console.log("Ini tidak akan muncul"))
    .catch(err => console.log("Error (expected):", err.message));

// ---

// ### SOAL 6: Promise.all & Promise.allSettled
// **Medium | 7 menit**

function fetchProduct(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (id === 99) return reject(new Error(`Product ${id} tidak ada`));
            resolve({ id, name: `Product_${id}`, price: id * 10000, stock: id * 5 });
        }, Math.random() * 500 + 100);
    });
}

function fetchCart(productIds) {
    return Promise.all(productIds.map(id => fetchProduct(id)));
}

function fetchCartSafe(productIds) {
    return Promise.allSettled(productIds.map(id => fetchProduct(id)))
        .then(results => {
            const success = results
                .filter(r => r.status === "fulfilled")
                .map(r => r.value);
            const failed = results
                .filter(r => r.status === "rejected")
                .map((r, i) => productIds[results.indexOf(r)]);

            // Cara lebih akurat untuk dapatkan failed ids
            const failedIds = [];
            results.forEach((r, i) => {
                if (r.status === "rejected") failedIds.push(productIds[i]);
            });

            return { success, failed: failedIds };
        });
}

function fetchFastest(productIds) {
    return Promise.race(productIds.map(id => fetchProduct(id)));
}

// Test:
fetchCart([1, 2, 3])
    .then(products => console.log("Cart:", products.map(p => p.name)));

fetchCart([1, 99, 3])
    .catch(err => console.log("Cart gagal (expected):", err.message));

fetchCartSafe([1, 99, 3])
    .then(result => {
        console.log("Berhasil:", result.success.map(p => p.name));
        console.log("Gagal ids:", result.failed);
    });

fetchFastest([5, 10, 15])
    .then(p => console.log("Tercepat:", p.name));

// ---

// ### SOAL 7: Chaining + Transformasi Data
// **Medium | 7 menit**

function getTransactions(userId) {
    return new Promise(resolve => {
        setTimeout(() => resolve([
            { id: 1, productId: 10, qty: 2 },
            { id: 2, productId: 20, qty: 1 },
            { id: 3, productId: 10, qty: 3 }
        ]), 300);
    });
}

function getProductDetails(productId) {
    return new Promise(resolve => {
        setTimeout(() => resolve({
            id: productId,
            name: `Product ${productId}`,
            price: productId * 5000
        }), 200);
    });
}

async function enrichTransactions(userId) {
    // 1. Ambil semua transaksi
    const transactions = await getTransactions(userId);

    // 2. Ambil semua product details secara paralel
    const uniqueProductIds = [...new Set(transactions.map(t => t.productId))];
    const products = await Promise.all(
        uniqueProductIds.map(id => getProductDetails(id))
    );

    // Buat map productId -> product untuk lookup cepat
    const productMap = {};
    products.forEach(p => productMap[p.id] = p);

    // 3. Gabungkan transaksi dengan info produk
    return transactions.map(t => ({
        ...t,
        product: productMap[t.productId],
        total: productMap[t.productId].price * t.qty
    }));
}

// Test:
enrichTransactions(1).then(transactions => {
    transactions.forEach(t => {
        console.log(`Transaksi #${t.id}: ${t.product.name} x${t.qty} = Rp${t.total.toLocaleString("id-ID")}`);
    });
});
