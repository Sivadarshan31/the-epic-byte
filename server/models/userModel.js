const db = require('../config/db');

/**
 * Data Access Model for Users Table
 */
class UserModel {
    /**
     * Create a new user record in SQLite
     * @param {Object} user 
     * @returns {Promise<Object>} Created user metadata (lastID, changes)
     */
    static async createUser({ full_name, email, password, phone = null, college = null, department = null, year_of_study = null, role = 'student' }) {
        const sql = `
            INSERT INTO users (full_name, email, password, phone, college, department, year_of_study, role)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `;
        const params = [full_name, email, password, phone, college, department, year_of_study, role];
        return await db.run(sql, params);
    }

    /**
     * Find user by email address
     * @param {string} email 
     * @returns {Promise<Object|null>} User object or null
     */
    static async findByEmail(email) {
        const sql = `SELECT * FROM users WHERE email = ? LIMIT 1`;
        return await db.get(sql, [email.toLowerCase().trim()]);
    }

    /**
     * Find user by ID (excluding password hash by default)
     * @param {number} id 
     * @returns {Promise<Object|null>} User object or null
     */
    static async findById(id) {
        const sql = `
            SELECT id, full_name, email, phone, college, department, year_of_study, skills, resume_url, role, created_at 
            FROM users 
            WHERE id = ? LIMIT 1
        `;
        return await db.get(sql, [id]);
    }
}

module.exports = UserModel;
