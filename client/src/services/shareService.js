import api from './api';

export const shareService = {
  /**
   * Share opportunity via backend email service
   * POST /api/share/email
   */
  shareViaEmail: async (recipientEmail, opportunity) => {
    const response = await api.post('/share/email', {
      recipient_email: recipientEmail,
      opportunity
    });
    return response.data;
  },

  /**
   * Generate direct WhatsApp web/app share URL (https://wa.me/?text=...)
   * Works for Jobs, Internships, Hackathons, Scholarships, and Research Funding
   */
  generateWhatsAppLink: (opportunity) => {
    if (!opportunity) return 'https://wa.me/';

    const text = `🎯 *${opportunity.category || 'Opportunity'} Alert on CareerAgent AI*
    
📌 *${opportunity.title}*
🏢 *Organization:* ${opportunity.organization}
📍 *Location:* ${opportunity.location || 'Remote'}
💰 *Compensation/Prize:* ${opportunity.salary_or_prize || 'Competitive'}
⏰ *Deadline:* ${opportunity.deadline ? opportunity.deadline.split(' ')[0] : 'Ongoing'}

Apply here: ${opportunity.application_url}`;

    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  }
};

export default shareService;
