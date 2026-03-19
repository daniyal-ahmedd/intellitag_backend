const sqlite3 = require('sqlite3').verbose();

const db= new sqlite3.Database('./intellitag.db');

db.run(`
    CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    content TEXT NOT NULL
    )`)

function insertPost(content) {
    return new Promise((resolve, reject)=> {
        db.run(
            `INSERT INTO posts (content) VALUES (?)`,
            [content],
            function (err) {
                if (err) return reject(err);
                resolve(this.lastID);
            }
        )
    })
}

module.exports = {db, insertPost};