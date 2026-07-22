const bcrypt = require('bcryptjs');

const SALT_ROUNDS = 10;

/**
 * Hash plain password string using bcryptjs
 * @param {string} password 
 * @returns {Promise<string>} hashed password
 */
async function hashPassword(password) {
    if (!password) throw new Error('Password is required for hashing');
    return await bcrypt.hash(password, SALT_ROUNDS);
}

/**
 * Compare plain text password against stored hash
 * @param {string} password 
 * @param {string} hash 
 * @returns {Promise<boolean>} match status
 */
async function comparePassword(password, hash) {
    if (!password || !hash) return false;
    return await bcrypt.compare(password, hash);
}

module.exports = {
    hashPassword,
    comparePassword
};
