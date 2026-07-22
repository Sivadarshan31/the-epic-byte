import React, { useState } from 'react';
import { Send, Sparkles } from 'lucide-react';

export const ChatInput = ({ onSendMessage, loading }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim() || loading) return;
    onSendMessage(text.trim());
    setText('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full">
      <div className="glass-card p-2 rounded-2xl border border-slate-800 flex items-end gap-2 shadow-2xl bg-slate-950/80">
        <textarea
          rows={1}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask AI Career Assistant (e.g. 'Find AI internships' or 'Research grants')..."
          className="flex-1 px-4 py-2.5 bg-transparent border-0 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none resize-none max-h-32 min-h-[42px]"
        />

        <button
          type="submit"
          disabled={loading || !text.trim()}
          className="btn-gradient px-4 py-2.5 rounded-xl font-semibold text-xs flex items-center gap-1.5 shadow-glow disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
        >
          {loading ? (
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <Send className="w-3.5 h-3.5" /> Send
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default ChatInput;
