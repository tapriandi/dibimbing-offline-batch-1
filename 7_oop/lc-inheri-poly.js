// ## INHERITANCE & POLYMORPHISM

// ---

// ### SOAL 8: Media Player Hierarchy
// **Medium | 8 menit**

class Media {
    constructor(title, duration) {
        this.title = title;
        this.duration = duration;
        this.isPlaying = false;
    }

    play() {
        this.isPlaying = true;
        console.log(`Playing: ${this.title}`);
    }

    pause() {
        this.isPlaying = false;
        console.log(`Paused: ${this.title}`);
    }

    stop() {
        this.isPlaying = false;
        console.log(`Stopped: ${this.title}`);
    }

    get formattedDuration() {
        const mm = Math.floor(this.duration / 60);
        const ss = String(this.duration % 60).padStart(2, "0");
        return `${mm}:${ss}`;
    }

    info() {
        return `${this.title} [${this.formattedDuration}]`;
    }
}

class Song extends Media {
    constructor(title, duration, artist, album) {
        super(title, duration);
        this.artist = artist;
        this.album = album;
    }

    info() {
        return `[Song] ${this.title} - ${this.artist} (${this.album}) | ${this.formattedDuration}`;
    }
}

class Podcast extends Media {
    constructor(title, duration, host, episode) {
        super(title, duration);
        this.host = host;
        this.episode = episode;
    }

    info() {
        return `[Podcast] ${this.title} | Host: ${this.host} | Ep. ${this.episode} | ${this.formattedDuration}`;
    }

    skipIntro(seconds = 30) {
        console.log(`Skipping ${seconds}s intro of "${this.title}"`);
    }
}

class Audiobook extends Media {
    constructor(title, duration, author, chapter, totalChapters) {
        super(title, duration);
        this.author = author;
        this.chapter = chapter;
        this.totalChapters = totalChapters;
    }

    info() {
        return `[Audiobook] ${this.title} by ${this.author} | Chapter ${this.chapter}/${this.totalChapters} | ${this.formattedDuration}`;
    }

    nextChapter() {
        if (this.chapter < this.totalChapters) {
            this.chapter++;
            console.log(`Next chapter: ${this.chapter}/${this.totalChapters}`);
        } else {
            console.log("Sudah di chapter terakhir.");
        }
    }
}

// Test:
let song = new Song("Bohemian Rhapsody", 354, "Queen", "A Night at the Opera");
let pod = new Podcast("Tech Talk", 1800, "Andi", 42);
let book = new Audiobook("Clean Code", 28800, "Robert Martin", 1, 17);

let media = [song, pod, book];
media.forEach(m => {
    m.play();
    console.log(m.info());
});

// ---

// ### SOAL 9: Payment System (Polymorphism)
// **Medium | 8 menit**

class Payment {
    constructor(amount) {
        this.amount = amount;
        this.status = "pending";
    }

    process() {
        throw new Error("Method process() harus diimplementasikan!");
    }

    get receipt() {
        return `Payment Rp${this.amount.toLocaleString("id-ID")} - Status: ${this.status}`;
    }

    refund() {
        throw new Error("Method refund() harus diimplementasikan!");
    }
}

class CashPayment extends Payment {
    constructor(amount, receivedAmount) {
        super(amount);
        this.receivedAmount = receivedAmount;
    }

    process() {
        if (this.receivedAmount < this.amount) {
            console.log("Uang tidak cukup!");
            return;
        }
        this.status = "completed";
        console.log(`Cash payment Rp${this.amount.toLocaleString("id-ID")} berhasil. Kembalian: Rp${this.change.toLocaleString("id-ID")}`);
    }

    get change() {
        return this.receivedAmount - this.amount;
    }

    refund() {
        this.status = "refunded";
        console.log(`Refund cash Rp${this.amount.toLocaleString("id-ID")} ke pelanggan.`);
    }
}

class CardPayment extends Payment {
    constructor(amount, cardNumber, bank) {
        super(amount);
        this.cardNumber = cardNumber;
        this.bank = bank;
    }

    process() {
        const masked = `****${this.cardNumber.slice(-4)}`;
        this.status = "completed";
        console.log(`Card ${masked} (${this.bank}) charged Rp${this.amount.toLocaleString("id-ID")}`);
    }

    refund() {
        this.status = "refunded";
        console.log(`Refund Rp${this.amount.toLocaleString("id-ID")} ke kartu ****${this.cardNumber.slice(-4)}`);
    }
}

class QRISPayment extends Payment {
    constructor(amount, merchantId) {
        super(amount);
        this.merchantId = merchantId;
    }

    process() {
        const ref = `QRIS-${this.merchantId}-${Date.now()}`;
        this.status = "completed";
        console.log(`QRIS payment Rp${this.amount.toLocaleString("id-ID")} | Ref: ${ref}`);
    }

    refund() {
        this.status = "refunded";
        console.log(`Refund Rp${this.amount.toLocaleString("id-ID")} ke e-wallet via QRIS.`);
    }
}

function processAllPayments(payments) {
    payments.forEach(p => {
        p.process();
        console.log(p.receipt);
        console.log("---");
    });
}

// Test:
let payments = [
    new CashPayment(75000, 100000),
    new CardPayment(250000, "4111222233334444", "BCA"),
    new QRISPayment(50000, "MERCHANT001")
];

processAllPayments(payments);

// ---

// ### SOAL 10: Notification System (Polymorphism)
// **Medium | 7 menit**

class Notification {
    constructor(message, recipient) {
        this.message = message;
        this.recipient = recipient;
        this.sentAt = null;
    }

    send() {
        throw new Error("Method send() harus diimplementasikan!");
    }

    get status() {
        return this.sentAt ? "sent" : "pending";
    }

    toString() {
        return `[${this.status.toUpperCase()}] To: ${this.recipient} | "${this.message}"`;
    }
}

class EmailNotification extends Notification {
    constructor(message, recipient, subject, cc = []) {
        super(message, recipient);
        this.subject = subject;
        this.cc = cc;
    }

    send() {
        this.sentAt = new Date();
        const ccStr = this.cc.length > 0 ? ` (CC: ${this.cc.join(", ")})` : "";
        console.log(`[Email] To: ${this.recipient}${ccStr} | Subject: ${this.subject} | "${this.message}"`);
    }
}

class SMSNotification extends Notification {
    constructor(message, phoneNumber, maxLength = 160) {
        const trimmed = message.length > maxLength
            ? message.slice(0, maxLength - 3) + "..."
            : message;
        super(trimmed, phoneNumber);
        this.phoneNumber = phoneNumber;
        this.maxLength = maxLength;
    }

    send() {
        this.sentAt = new Date();
        console.log(`[SMS] To: ${this.phoneNumber} | "${this.message}"`);
    }
}

class PushNotification extends Notification {
    constructor(message, recipient, appName, icon) {
        super(message, recipient);
        this.appName = appName;
        this.icon = icon;
    }

    send() {
        this.sentAt = new Date();
        console.log(`[Push] ${this.appName} ${this.icon} To: ${this.recipient} | "${this.message}"`);
    }
}

class NotificationManager {
    #queue;

    constructor() {
        this.#queue = [];
    }

    addToQueue(notification) {
        this.#queue.push(notification);
    }

    sendAll() {
        this.#queue.forEach(n => n.send());
    }

    get pendingCount() {
        return this.#queue.filter(n => n.status === "pending").length;
    }
}

// Test:
let mgr = new NotificationManager();
mgr.addToQueue(new EmailNotification("Pesanan dikirim", "andi@mail.com", "Order #123", ["cs@shop.com"]));
mgr.addToQueue(new SMSNotification("Kode OTP: 123456", "081234567890"));
mgr.addToQueue(new PushNotification("Flash sale dimulai!", "user_001", "ShopApp", "bell-icon"));

mgr.sendAll();
console.log(mgr.pendingCount); // 0
