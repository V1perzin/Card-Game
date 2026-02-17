const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./cards.db');

db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS cards (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            game TEXT NOT NULL,
            rarity TEXT NOT NULL,
            price REAL NOT NULL
        )
    `);
});

module.exports = db;
