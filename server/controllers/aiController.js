const AIService = require('../services/aiService');

class AIController {
    /**
     * POST /api/ai/chat
     * AI Agent chat & opportunity finder endpoint
     */
    static async chat(req, res, next) {
        try {
            const { message } = req.body;

            if (!message || typeof message !== 'string') {
                return res.status(400).json({
                    success: false,
                    message: "Invalid request: 'message' string field is required"
                });
            }

            const response = await AIService.processChat(message);
            return res.status(200).json(response);
        } catch (err) {
            next(err);
        }
    }
}

module.exports = AIController;
