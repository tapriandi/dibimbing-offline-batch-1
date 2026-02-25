// Exercise: Async JavaScript

// 1. simulateDelay(ms) -> Promise yang resolve setelah ms milidetik
function simulateDelay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// 2. fetchUserData(id) -> simulasi fetch user
function fetchUserData(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (id <= 0) {
                reject(new Error("ID tidak valid"));
                return;
            }
            resolve({ id, name: `User_${id}`, email: `user${id}@mail.com` });
        }, 500);
    });
}

function fetchUserPosts(userId) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve([
                { id: 1, title: `Post 1 oleh User ${userId}` },
                { id: 2, title: `Post 2 oleh User ${userId}` }
            ]);
        }, 600);
    });
}

function fetchUserFriends(userId) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve([
                { id: 10, name: "Budi" },
                { id: 11, name: "Citra" }
            ]);
        }, 400);
    });
}

// 3. loadDashboard(userId) -> ambil user + posts + friends secara paralel
async function loadDashboard(userId) {
    try {
        const user = await fetchUserData(userId);

        // Paralel: posts dan friends tidak saling bergantung
        const [posts, friends] = await Promise.all([
            fetchUserPosts(user.id),
            fetchUserFriends(user.id)
        ]);

        return { user, posts, friends };
    } catch (error) {
        console.log("Dashboard gagal dimuat:", error.message);
        return null;
    }
}

// 4. fetchWithTimeout(promise, timeoutMs)
function fetchWithTimeout(promise, timeoutMs) {
    const timeout = new Promise((_, reject) =>
        setTimeout(() => reject(new Error("Timeout!")), timeoutMs)
    );
    return Promise.race([promise, timeout]);
}

// --- Test ---
console.log("=== Exercise Async JavaScript ===\n");

// Test simulateDelay
console.log("Menunggu 1 detik...");
simulateDelay(1000).then(() => console.log("1 detik berlalu!\n"));

// Test fetchUserData
fetchUserData(1)
    .then(user => console.log("User:", user))
    .catch(err => console.log("Error:", err.message));

fetchUserData(-1)
    .then(user => console.log("User:", user))
    .catch(err => console.log("Error (expected):", err.message));

// Test loadDashboard
loadDashboard(3).then(dashboard => {
    if (dashboard) {
        console.log("\n=== Dashboard ===");
        console.log("User:", dashboard.user.name);
        console.log("Posts:", dashboard.posts.length);
        console.log("Friends:", dashboard.friends.map(f => f.name).join(", "));
    }
});

// Test fetchWithTimeout
const slowRequest = simulateDelay(3000).then(() => "data");
fetchWithTimeout(slowRequest, 1500)
    .then(data => console.log("Data:", data))
    .catch(err => console.log("Timeout test (expected):", err.message));
