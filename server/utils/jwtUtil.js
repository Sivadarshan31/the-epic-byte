const jwt = require('jsonwebtoken');
const config = require('../config/env');

/**
 * Generate signed JWT token
 * @param {object} payload - User session attributes (id, email, role)
 * @returns {string} Signed JWT token
 */
function generateToken(payload) {
    return jwt.sign(payload, config.jwtSecret, {
        expiresIn: config.jwtExpiresIn
    });
}

/**
 * Verify JWT token string
 * @param {string} token 
 * @returns {object} Decoded token payload
 */
function verifyToken(token) {
    return jwt.verify(token, config.jwtSecret);
}

module.exports = {
    generateToken,
    verifyToken
};
