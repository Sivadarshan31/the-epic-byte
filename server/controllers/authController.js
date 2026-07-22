const AuthService = require('../services/authService');
const { successResponse } = require('../utils/apiResponse');

class AuthController {
    /**
     * POST /api/auth/register
     */
    static async register(req, res, next) {
        try {
            await AuthService.register(req.body);
            return res.status(201).json({
                success: true,
                message: "Registration successful"
            });
        } catch (err) {
            next(err);
        }
    }

    /**
     * POST /api/auth/login
     */
    static async login(req, res, next) {
        try {
            const { email, password } = req.body;
            const result = await AuthService.login(email, password);
            return res.status(200).json({
                token: result.token,
                user: result.user
            });
        } catch (err) {
            next(err);
        }
    }

    /**
     * GET /api/auth/me (Protected Route)
     */
    static async getCurrentUser(req, res, next) {
        try {
            const userId = req.user.id;
            const user = await AuthService.getCurrentUser(userId);
            return successResponse(res, 200, "User profile retrieved successfully", user);
        } catch (err) {
            next(err);
        }
    }

    /**
     * POST /api/auth/logout
     */
    static async logout(req, res, next) {
        try {
            return res.status(200).json({
                success: true,
                message: "Logout successful"
            });
        } catch (err) {
            next(err);
        }
    }
}

module.exports = AuthController;
