import React from 'react';
import shareService from '../../services/shareService';
import { MessageSquareShare } from 'lucide-react';

export const WhatsAppShareButton = ({ opportunity, className = '' }) => {
  const whatsappUrl = shareService.generateWhatsAppLink(opportunity);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`px-3.5 py-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 text-xs font-semibold flex items-center gap-1.5 transition-all shadow-md ${className}`}
      title="Share via WhatsApp"
    >
      <MessageSquareShare className="w-4 h-4" /> Share on WhatsApp
    </a>
  );
};

export default WhatsAppShareButton;
