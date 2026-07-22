const EmailService = require('../services/emailService');
const { successResponse } = require('../utils/apiResponse');

class ShareController {
    /**
     * POST /api/share/email
     * Share opportunity via email
     */
    static async shareViaEmail(req, res, next) {
        try {
            const { recipient_email, opportunity } = req.body;
            const senderName = req.user ? req.user.email : 'A fellow student';

            if (!recipient_email || !opportunity) {
                return res.status(400).json({
                    success: false,
                    message: 'Recipient email and opportunity details are required'
                });
            }

            const result = await EmailService.sendOpportunityShare({
                recipientEmail: recipient_email,
                senderName,
                opportunity
            });

            return successResponse(res, 200, 'Opportunity shared successfully via email', result);
        } catch (err) {
            next(err);
        }
    }
}

module.exports = ShareController;
