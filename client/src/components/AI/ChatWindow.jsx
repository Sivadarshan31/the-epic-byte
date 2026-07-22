import React, { useEffect, useRef } from 'react';
import ChatBubble from './ChatBubble';
import TypingIndicator from './TypingIndicator';
import { Bot, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';

export const ChatWindow = ({ messages = [], loading, error, onRetry }) => {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  return (
    <div className="glass-card p-6 rounded-3xl border border-slate-800 h-[520px] overflow-y-auto flex flex-col space-y-6 shadow-2xl relative">
      
      {/* Empty State Welcome Banner */}
      {messages.length === 0 && (
        <div className="my-auto text-center space-y-4 max-w-md mx-auto p-6">
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-brand-600 to-purple-600 flex items-center justify-center text-white mx-auto shadow-glow">
            <Bot className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-white tracking-tight flex items-center justify-center gap-2">
            Career AI Assistant <Sparkles className="w-5 h-5 text-brand-400" />
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
            Hi! I'm your Career AI Assistant. Ask me about jobs, internships, hackathons, scholarships, or research funding.
          </p>
        </div>
      )}

      {/* Render Chat Messages */}
      {messages.map((msg, index) => (
        <ChatBubble key={index} message={msg} />
      ))}

      {/* Typing Loading State */}
      {loading && <TypingIndicator />}

      {/* Error Alert with Retry */}
      {error && (
        <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center justify-between gap-3 my-2">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
          {onRetry && (
            <button
              onClick={onRetry}
              className="px-3 py-1 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-300 font-semibold text-[11px] flex items-center gap-1 shrink-0"
            >
              <RefreshCw className="w-3 h-3" /> Retry
            </button>
          )}
        </div>
      )}

      <div ref={messagesEndRef} />
    </div>
  );
};

export default ChatWindow;
