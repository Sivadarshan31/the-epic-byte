const nodemailer = require('nodemailer');

class EmailService {
    /**
     * Create mock / test Nodemailer transporter
     */
    static async getTransporter() {
        return nodemailer.createTransport({
            jsonTransport: true
        });
    }

    /**
     * Send Opportunity Share Email
     */
    static async sendOpportunityShare({ recipientEmail, senderName, opportunity }) {
        const transporter = await this.getTransporter();

        const htmlContent = `
            <div style="font-family: Arial, sans-serif; background-color: #0f172a; color: #f8fafc; padding: 24px; borderRadius: 16px;">
                <h2 style="color: #818cf8;">✨ ${senderName} shared an opportunity with you on CareerAgent AI</h2>
                <div style="background-color: #1e293b; padding: 20px; border-radius: 12px; border: 1px solid #334155;">
                    <span style="background-color: #4f46e5; color: #fff; padding: 4px 12px; border-radius: 20px; font-size: 12px;">
                        ${opportunity.category}
                    </span>
                    <h3 style="color: #ffffff; margin-top: 12px;">${opportunity.title}</h3>
                    <p style="color: #94a3b8;"><strong>Organization:</strong> ${opportunity.organization}</p>
                    <p style="color: #94a3b8;"><strong>Location:</strong> ${opportunity.location}</p>
                    <p style="color: #94a3b8;"><strong>Deadline:</strong> ${opportunity.deadline || 'Ongoing'}</p>
                    <p style="color: #cbd5e1; margin-top: 16px;">${opportunity.description}</p>
                    <a href="${opportunity.application_url}" style="display: inline-block; background-color: #6366f1; color: white; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-weight: bold; margin-top: 16px;">
                        Apply Now &rarr;
                    </a>
                </div>
            </div>
        `;

        const mailOptions = {
            from: '"CareerAgent AI" <notifications@careeragent.ai>',
            to: recipientEmail,
            subject: `[CareerAgent AI] ${senderName} shared: ${opportunity.title}`,
            html: htmlContent
        };

        const info = await transporter.sendMail(mailOptions);
        return { success: true, messageId: info.messageId, recipient: recipientEmail };
    }

    /**
     * Send Weekly Digest Email Template
     */
    static async sendWeeklyDigest(recipientEmail, opportunities = []) {
        const transporter = await this.getTransporter();

        const itemsHtml = opportunities.slice(0, 5).map(item => `
            <div style="border-bottom: 1px solid #334155; padding-bottom: 12px; margin-bottom: 12px;">
                <h4 style="color: #818cf8; margin: 0;">${item.title} (${item.category})</h4>
                <p style="color: #94a3b8; font-size: 13px; margin: 4px 0;">${item.organization} • ${item.location}</p>
            </div>
        `).join('');

        const mailOptions = {
            from: '"CareerAgent AI Digest" <digest@careeragent.ai>',
            to: recipientEmail,
            subject: `[Weekly Digest] Your Top AI-Matched Career Opportunities`,
            html: `
                <div style="font-family: Arial, sans-serif; background-color: #0f172a; color: #f8fafc; padding: 24px;">
                    <h2 style="color: #6366f1;">🚀 Your Weekly CareerAgent AI Match Digest</h2>
                    <p style="color: #94a3b8;">Here are this week's top active listings matching your student profile:</p>
                    <div style="background-color: #1e293b; padding: 20px; border-radius: 12px;">
                        ${itemsHtml}
                    </div>
                </div>
            `
        };

        return await transporter.sendMail(mailOptions);
    }

    /**
     * Send Deadline Reminder Email Template
     */
    static async sendDeadlineReminder(recipientEmail, opportunity) {
        const transporter = await this.getTransporter();

        const mailOptions = {
            from: '"CareerAgent AI Reminders" <reminders@careeragent.ai>',
            to: recipientEmail,
            subject: `⏰ Deadline Reminder: ${opportunity.title} closes soon!`,
            html: `
                <div style="font-family: Arial, sans-serif; background-color: #0f172a; color: #f8fafc; padding: 24px;">
                    <h2 style="color: #ef4444;">⏰ Application Closing Soon</h2>
                    <p style="color: #cbd5e1;">The application for <strong>${opportunity.title}</strong> at ${opportunity.organization} is closing on ${opportunity.deadline}.</p>
                    <a href="${opportunity.application_url}" style="background-color: #6366f1; color: white; padding: 10px 20px; border-radius: 8px; text-decoration: none;">Submit Application</a>
                </div>
            `
        };

        return await transporter.sendMail(mailOptions);
    }

    /**
     * Send Application Confirmation Email Template
     */
    static async sendApplicationConfirmation(recipientEmail, opportunityTitle) {
        const transporter = await this.getTransporter();

        const mailOptions = {
            from: '"CareerAgent AI Tracker" <tracker@careeragent.ai>',
            to: recipientEmail,
            subject: `✅ Application Tracked: ${opportunityTitle}`,
            html: `
                <div style="font-family: Arial, sans-serif; background-color: #0f172a; color: #f8fafc; padding: 24px;">
                    <h2 style="color: #10b981;">✅ Application Successfully Tracked</h2>
                    <p style="color: #cbd5e1;">You marked <strong>${opportunityTitle}</strong> as Applied in your CareerAgent AI Dashboard.</p>
                </div>
            `
        };

        return await transporter.sendMail(mailOptions);
    }
}

module.exports = EmailService;
