// ## CORE — ASYNC/AWAIT & ERROR HANDLING + ADVANCED

// ---

// ### SOAL 8: Async/Await Dasar
// **Medium | 7 menit**

function simulateFetch(data, delay = 500, shouldFail = false) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldFail) reject(new Error("Network Error"));
            else resolve(data);
        }, delay);
    });
}

// Versi async/await dari getDataPromise
async function getDataAsync() {
    try {
        const data = await simulateFetch({ id: 1, value: "hello" });
        console.log("Data:", data);

        const result = await simulateFetch({ doubled: data.value + data.value });
        console.log("Doubled:", result);

        return result;
    } catch (err) {
        console.log("Error:", err.message);
    }
}

// Versi async/await dari loadUserAndPosts
async function loadUserAndPostsAsync(userId) {
    try {
        const user = await simulateFetch({ id: userId, name: "Andi" });
        const posts = await simulateFetch([`Post 1 by ${user.name}`, `Post 2 by ${user.name}`]);
        return { user, posts };
    } catch (err) {
        console.log("Error:", err.message);
        return null;
    }
}

// Test:
getDataAsync();
loadUserAndPostsAsync(1).then(result => {
    if (result) console.log(`${result.user.name}: ${result.posts.length} posts`);
});

// ---

// ### SOAL 9: Error Handling Lanjutan
// **Medium | 8 menit**

class ApiService {
    #baseUrl;
    #timeout;

    constructor(baseUrl, timeout = 3000) {
        this.#baseUrl = baseUrl;
        this.#timeout = timeout;
    }

    async get(endpoint) {
        const fetchPromise = new Promise((resolve, reject) => {
            const delay = 200 + Math.random() * 600;

            setTimeout(() => {
                if (endpoint.includes("error")) {
                    reject(new Error("Server Error 500"));
                } else if (endpoint.includes("slow")) {
                    // Akan di-race dengan timeout
                    setTimeout(() => resolve({ endpoint, data: "slow data" }), 5000);
                } else {
                    resolve({ endpoint, data: `mock data for ${endpoint}` });
                }
            }, delay);
        });

        const timeoutPromise = new Promise((_, reject) =>
            setTimeout(() => reject(new Error("Request timeout")), this.#timeout)
        );

        return Promise.race([fetchPromise, timeoutPromise]);
    }

    async getWithRetry(endpoint, maxRetries = 3) {
        let lastError;

        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            console.log(`Attempt ${attempt}/${maxRetries}...`);
            try {
                return await this.get(endpoint);
            } catch (error) {
                lastError = error;
                if (attempt < maxRetries) {
                    await new Promise(r => setTimeout(r, 500 * attempt)); // Exponential backoff
                }
            }
        }

        throw lastError;
    }

    async getMultiple(endpoints) {
        const results = await Promise.allSettled(
            endpoints.map(ep => this.get(ep))
        );

        const success = [];
        const errors = [];

        results.forEach((result, i) => {
            if (result.status === "fulfilled") {
                success.push(result.value);
            } else {
                errors.push({ endpoint: endpoints[i], message: result.reason.message });
            }
        });

        return { success, errors };
    }
}

// Test:
const api = new ApiService("https://api.example.com");

api.get("/users")
    .then(data => console.log("Users:", data))
    .catch(err => console.log("Error:", err.message));

api.get("/error/users")
    .catch(err => console.log("Expected error:", err.message));

api.get("/slow/data")
    .catch(err => console.log("Expected timeout:", err.message));

api.getMultiple(["/users", "/error/posts", "/products"])
    .then(result => {
        console.log("Success count:", result.success.length);
        console.log("Error endpoints:", result.errors.map(e => e.endpoint));
    });

// ---

// ### SOAL 10: Async Loop Pattern
// **Medium | 7 menit**

function processItem(item) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (item < 0) return reject(new Error(`Item ${item} invalid`));
            resolve(item * 2);
        }, 100 + Math.random() * 200);
    });
}

async function processSequential(items) {
    const results = [];
    const errors = [];

    for (const item of items) { // BENAR: for...of, bukan forEach
        try {
            const result = await processItem(item);
            results.push(result);
        } catch (err) {
            errors.push({ item, message: err.message });
        }
    }

    return { results, errors };
}

async function processParallel(items) {
    const settled = await Promise.allSettled(items.map(item => processItem(item)));

    const results = [];
    const errors = [];

    settled.forEach((result, i) => {
        if (result.status === "fulfilled") {
            results.push(result.value);
        } else {
            errors.push({ item: items[i], message: result.reason.message });
        }
    });

    return { results, errors };
}

async function processBatch(items, batchSize) {
    const allResults = [];

    for (let i = 0; i < items.length; i += batchSize) {
        const batch = items.slice(i, i + batchSize);
        const batchResults = await Promise.all(batch.map(item => processItem(item)));
        allResults.push(...batchResults);
    }

    return allResults;
}

// Test:
const items = [1, 2, -1, 4, -2, 6];

processSequential(items).then(r => {
    console.log("Sequential results:", r.results);
    console.log("Sequential errors:", r.errors.length);
});

processParallel(items).then(r => {
    console.log("Parallel results:", r.results);
    console.log("Parallel errors:", r.errors.length);
});

processBatch([1, 2, 3, 4, 5, 6], 2).then(results => {
    console.log("Batch results:", results); // [2, 4, 6, 8, 10, 12]
});

// ---

// ### SOAL 11: HTTP Client dengan Fetch API
// **Hard | 12 menit**

class HttpClient {
    #baseUrl;
    #defaultHeaders;

    constructor(baseUrl, defaultHeaders = {}) {
        this.#baseUrl = baseUrl;
        this.#defaultHeaders = {
            "Content-Type": "application/json",
            ...defaultHeaders
        };
    }

    async #handleResponse(response) {
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
        }
        return response.json();
    }

    #buildUrl(path, params = {}) {
        const url = new URL(this.#baseUrl + path);
        Object.entries(params).forEach(([key, val]) => {
            url.searchParams.append(key, val);
        });
        return url.toString();
    }

    async get(path, params = {}) {
        const url = this.#buildUrl(path, params);
        const response = await fetch(url, {
            method: "GET",
            headers: this.#defaultHeaders
        });
        return this.#handleResponse(response);
    }

    async post(path, body) {
        const response = await fetch(this.#baseUrl + path, {
            method: "POST",
            headers: this.#defaultHeaders,
            body: JSON.stringify(body)
        });
        return this.#handleResponse(response);
    }

    async put(path, body) {
        const response = await fetch(this.#baseUrl + path, {
            method: "PUT",
            headers: this.#defaultHeaders,
            body: JSON.stringify(body)
        });
        return this.#handleResponse(response);
    }

    async delete(path) {
        const response = await fetch(this.#baseUrl + path, {
            method: "DELETE",
            headers: this.#defaultHeaders
        });
        return this.#handleResponse(response);
    }

    withAuth(token) {
        return new HttpClient(this.#baseUrl, {
            ...this.#defaultHeaders,
            "Authorization": `Bearer ${token}`
        });
    }
}

// Test (jsonplaceholder):
const client = new HttpClient("https://jsonplaceholder.typicode.com");

async function demo() {
    try {
        const users = await client.get("/users");
        console.log("Users:", users.length); // 10

        const posts = await client.get("/posts", { userId: 1 });
        console.log("Posts by user 1:", posts.length); // 10

        const newTodo = await client.post("/todos", {
            title: "Belajar async/await",
            completed: false,
            userId: 1
        });
        console.log("New todo id:", newTodo.id);

    } catch (err) {
        console.log("Error:", err.message);
    }
}

demo();

// ---

// ### SOAL 12: Async State Manager
// **Hard | 12 menit**

class AsyncStateManager {
    #state;
    #listeners;
    #loading;

    constructor() {
        this.#state = {};
        this.#listeners = new Map();
        this.#loading = new Set();
    }

    async fetch(key, asyncFn, options = {}) {
        const { cache = false, ttl = 0 } = options;

        // Cek cache
        if (cache && this.#state[key]) {
            const { data, timestamp } = this.#state[key];
            const expired = ttl > 0 && Date.now() - timestamp > ttl;
            if (!expired) {
                return data; // Return dari cache
            }
        }

        this.#loading.add(key);

        try {
            const data = await asyncFn();
            this.#state[key] = { data, timestamp: Date.now() };
            this.#notify(key, data);
            return data;
        } finally {
            this.#loading.delete(key);
        }
    }

    #notify(key, data) {
        const callbacks = this.#listeners.get(key) || [];
        callbacks.forEach(cb => cb(data));
    }

    get(key) {
        return this.#state[key]?.data ?? null;
    }

    isLoading(key) {
        return this.#loading.has(key);
    }

    subscribe(key, callback) {
        if (!this.#listeners.has(key)) {
            this.#listeners.set(key, []);
        }
        this.#listeners.get(key).push(callback);

        // Return fungsi unsubscribe
        return () => {
            const callbacks = this.#listeners.get(key);
            const idx = callbacks.indexOf(callback);
            if (idx > -1) callbacks.splice(idx, 1);
        };
    }

    invalidate(key) {
        delete this.#state[key];
    }

    async prefetch(fetchMap) {
        const entries = Object.entries(fetchMap);
        const results = await Promise.all(
            entries.map(([key, asyncFn]) => this.fetch(key, asyncFn))
        );
        const map = new Map();
        entries.forEach(([key], i) => map.set(key, results[i]));
        return map;
    }
}

// Test:
const delay = ms => new Promise(r => setTimeout(r, ms));
const fakeApi = {
    getUsers: () => delay(500).then(() => [{ id: 1, name: "Andi" }, { id: 2, name: "Budi" }]),
    getPosts: () => delay(300).then(() => [{ id: 1, title: "Post 1" }]),
    getConfig: () => delay(100).then(() => ({ theme: "dark", lang: "id" }))
};

async function testStateManager() {
    const manager = new AsyncStateManager();

    const unsub = manager.subscribe("users", (data) => {
        console.log("Users updated:", data.length);
    });

    console.log("Loading:", manager.isLoading("users")); // false

    const users = await manager.fetch("users", fakeApi.getUsers, { cache: true, ttl: 5000 });
    console.log("Users fetched:", users.length); // 2

    // Fetch lagi -> dari cache, listener tidak dipanggil
    const cached = await manager.fetch("users", fakeApi.getUsers, { cache: true, ttl: 5000 });
    console.log("Cached users:", cached.length); // 2 (dari cache)

    const allData = await manager.prefetch({
        posts: fakeApi.getPosts,
        config: fakeApi.getConfig
    });
    console.log("Posts:", allData.get("posts").length);
    console.log("Config:", allData.get("config"));

    unsub(); // Unsubscribe
    await manager.fetch("users", fakeApi.getUsers, { cache: false });
    console.log("Listener tidak dipanggil setelah unsubscribe");
}

testStateManager();
