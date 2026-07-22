import React from 'react';
import { motion } from 'framer-motion';
import { Bot } from 'lucide-react';

export const TypingIndicator = () => {
  return (
    <div className="flex items-start gap-3 max-w-[85%]">
      <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-600 to-purple-600 flex items-center justify-center text-white shrink-0 shadow-glow">
        <Bot className="w-4 h-4" />
      </div>

      <div className="glass-card px-4 py-3 rounded-2xl rounded-tl-none border border-slate-800 flex items-center gap-1.5">
        <span className="text-xs text-slate-400 font-medium mr-1">CareerAgent AI thinking</span>
        <motion.div
          className="w-1.5 h-1.5 rounded-full bg-brand-400"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 0.1 }}
        />
        <motion.div
          className="w-1.5 h-1.5 rounded-full bg-purple-400"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 0.2 }}
        />
        <motion.div
          className="w-1.5 h-1.5 rounded-full bg-pink-400"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 0.3 }}
        />
      </div>
    </div>
  );
};

export default TypingIndicator;
