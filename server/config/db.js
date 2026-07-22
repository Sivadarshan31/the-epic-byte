const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');
const config = require('./env');

const dbDir = path.dirname(config.dbFilePath);
if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
}

let db = null;

/**
 * Connect to SQLite database and auto-initialize schema if needed.
 */
function connectDatabase() {
    return new Promise((resolve, reject) => {
        db = new sqlite3.Database(config.dbFilePath, (err) => {
            if (err) {
                console.error('❌ Failed to connect to SQLite Database:', err.message);
                return reject(err);
            }
            console.log(`✅ Connected to SQLite Database at: ${config.dbFilePath}`);
            
            // Enable Foreign Key support in SQLite
            db.run('PRAGMA foreign_keys = ON;', (pragmaErr) => {
                if (pragmaErr) {
                    console.warn('⚠️ Could not set PRAGMA foreign_keys = ON:', pragmaErr.message);
                }
                
                // Initialize database schema if tables do not exist
                initSchema()
                    .then(() => resolve(db))
                    .catch(reject);
            });
        });
    });
}

/**
 * Automatically runs schema.sql if tables do not exist yet.
 */
function initSchema() {
    return new Promise((resolve, reject) => {
        db.get("SELECT name FROM sqlite_master WHERE type='table' AND name='opportunities';", (err, row) => {
            if (err) return reject(err);

            if (!row && fs.existsSync(config.schemaFilePath)) {
                console.log('🔄 Initializing SQLite database schema from schema.sql...');
                const schemaSql = fs.readFileSync(config.schemaFilePath, 'utf8');
                db.exec(schemaSql, (execErr) => {
                    if (execErr) {
                        console.error('❌ Schema initialization failed:', execErr.message);
                        return reject(execErr);
                    }
                    console.log('✅ SQLite database schema and seed data initialized successfully.');
                    resolve();
                });
            } else {
                resolve();
            }
        });
    });
}

/**
 * Promise wrapper for db.all (fetch multiple rows)
 */
function query(sql, params = []) {
    return new Promise((resolve, reject) => {
        db.all(sql, params, (err, rows) => {
            if (err) return reject(err);
            resolve(rows);
        });
    });
}

/**
 * Promise wrapper for db.get (fetch single row)
 */
function get(sql, params = []) {
    return new Promise((resolve, reject) => {
        db.get(sql, params, (err, row) => {
            if (err) return reject(err);
            resolve(row);
        });
    });
}

/**
 * Promise wrapper for db.run (INSERT, UPDATE, DELETE)
 */
function run(sql, params = []) {
    return new Promise((resolve, reject) => {
        db.run(sql, params, function (err) {
            if (err) return reject(err);
            resolve({ lastID: this.lastID, changes: this.changes });
        });
    });
}

/**
 * Close database connection
 */
function closeDatabase() {
    return new Promise((resolve, reject) => {
        if (!db) return resolve();
        db.close((err) => {
            if (err) return reject(err);
            console.log('🔒 SQLite database connection closed.');
            resolve();
        });
    });
}

module.exports = {
    connectDatabase,
    closeDatabase,
    query,
    get,
    run,
    getDbInstance: () => db
};
