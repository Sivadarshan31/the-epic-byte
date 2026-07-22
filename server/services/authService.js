const UserModel = require('../models/userModel');
const { hashPassword, comparePassword } = require('../utils/bcryptUtil');
const { generateToken } = require('../utils/jwtUtil');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

class AuthService {
    /**
     * Register a new user
     * @param {Object} userData 
     */
    static async register(userData) {
        const { full_name, email, password, phone, college, department, year_of_study } = userData;

        if (!full_name || !email || !password) {
            const error = new Error('Full name, email, and password are required');
            error.statusCode = 400;
            throw error;
        }

        const normalizedEmail = email.toLowerCase().trim();
        if (!EMAIL_REGEX.test(normalizedEmail)) {
            const error = new Error('Invalid email format');
            error.statusCode = 400;
            throw error;
        }

        if (password.length < 8) {
            const error = new Error('Password must be at least 8 characters long');
            error.statusCode = 400;
            throw error;
        }

        const existingUser = await UserModel.findByEmail(normalizedEmail);
        if (existingUser) {
            const error = new Error('An account with this email already exists');
            error.statusCode = 409;
            throw error;
        }

        const hashedPassword = await hashPassword(password);

        const result = await UserModel.createUser({
            full_name: full_name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            phone: phone || null,
            college: college || null,
            department: department || null,
            year_of_study: year_of_study ? parseInt(year_of_study, 10) : null,
            role: 'student'
        });

        return { userId: result.lastID };
    }

    /**
     * Authenticate user and issue JWT token
     * @param {string} email 
     * @param {string} password 
     */
    static async login(email, password) {
        if (!email || !password) {
            const error = new Error('Email and password are required');
            error.statusCode = 400;
            throw error;
        }

        const normalizedEmail = email.toLowerCase().trim();

        const user = await UserModel.findByEmail(normalizedEmail);
        if (!user) {
            const error = new Error('Invalid email or password');
            error.statusCode = 401;
            throw error;
        }

        const isMatch = await comparePassword(password, user.password);
        if (!isMatch) {
            const error = new Error('Invalid email or password');
            error.statusCode = 401;
            throw error;
        }

        const tokenPayload = {
            id: user.id,
            email: user.email,
            role: user.role
        };
        const token = generateToken(tokenPayload);

        return {
            token,
            user: {
                id: user.id,
                name: user.full_name,
                email: user.email,
                role: user.role
            }
        };
    }

    /**
     * Get details of currently logged-in user
     * @param {number} userId 
     */
    static async getCurrentUser(userId) {
        const user = await UserModel.findById(userId);
        if (!user) {
            const error = new Error('User not found');
            error.statusCode = 404;
            throw error;
        }
        return user;
    }
}

module.exports = AuthService;
