import React from 'react';
import { motion } from 'framer-motion';
import { Bot, User, Sparkles } from 'lucide-react';
import OpportunityRecommendationCard from './OpportunityRecommendationCard';

export const ChatBubble = ({ message }) => {
  const isUser = message.sender === 'user';
  const timestamp = message.timestamp || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-3 max-w-[88%] ${isUser ? 'ml-auto flex-row-reverse' : ''}`}
    >
      {/* Avatar Icon */}
      <div
        className={`w-8 h-8 rounded-xl flex items-center justify-center text-white shrink-0 shadow-lg ${
          isUser
            ? 'bg-gradient-to-tr from-purple-600 to-indigo-600'
            : 'bg-gradient-to-tr from-brand-600 to-purple-600 shadow-glow'
        }`}
      >
        {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
      </div>

      {/* Bubble Content */}
      <div className="space-y-3 flex-1">
        <div
          className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-md ${
            isUser
              ? 'bg-gradient-to-r from-brand-600 to-purple-600 text-white rounded-tr-none font-medium'
              : 'glass-card border border-slate-800 text-slate-200 rounded-tl-none'
          }`}
        >
          <p className="whitespace-pre-line">{message.text}</p>
          <span className={`block text-[10px] mt-1.5 font-mono ${isUser ? 'text-brand-200 text-right' : 'text-slate-500'}`}>
            {timestamp}
          </span>
        </div>

        {/* AI Recommendations Cards Stream */}
        {!isUser && message.results && message.results.length > 0 && (
          <div className="space-y-2 pt-1">
            <p className="text-[11px] font-semibold text-brand-300 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Matched Recommendations ({message.results.length})
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {message.results.map((item, idx) => (
                <OpportunityRecommendationCard key={idx} item={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ChatBubble;
