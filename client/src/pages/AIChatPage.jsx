import React, { useState } from 'react';
import { aiService } from '../services/aiService';
import { Bot, Send, Sparkles, MapPin, ExternalLink, User } from 'lucide-react';

export const AIChatPage = () => {
  const [messages, setMessages] = useState([
    {
      sender: 'agent',
      text: "Hello! I'm your CareerAgent AI assistant. Ask me anything like \"Find AI internships in Bangalore\" or \"What scholarships are available for CS undergrads?\"",
      results: []
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || loading) return;

    const userText = inputMessage.trim();
    setInputMessage('');
    
    // Append user message
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setLoading(true);

    try {
      const response = await aiService.chat(userText);
      setMessages(prev => [
        ...prev,
        {
          sender: 'agent',
          text: response.answer,
          results: response.results || []
        }
      ]);
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          sender: 'agent',
          text: "I encountered an error searching for opportunities. Please try asking again!",
          results: []
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      
      {/* Header */}
      <div className="glass-card p-5 rounded-2xl border border-slate-800 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-purple-600 flex items-center justify-center shadow-glow">
          <Bot className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            AI Career Agent Chat <Sparkles className="w-4 h-4 text-brand-400" />
          </h1>
          <p className="text-xs text-slate-400">
            Ask natural queries to discover jobs, internships, hackathons, and research grants.
          </p>
        </div>
      </div>

      {/* Chat Messages Container */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 min-h-[450px] max-h-[600px] overflow-y-auto flex flex-col gap-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex gap-3 max-w-[85%] ${
              msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''
            }`}
          >
            <div className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center text-white ${
              msg.sender === 'user' ? 'bg-purple-600' : 'bg-brand-600'
            }`}>
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div className="space-y-3">
              <div className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-brand-600 text-white rounded-tr-none'
                  : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none'
              }`}>
                {msg.text}
              </div>

              {/* Matched Results Cards */}
              {msg.results && msg.results.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {msg.results.map((item, rIdx) => (
                    <div key={rIdx} className="glass-card p-3.5 rounded-xl border border-slate-800 text-xs space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 rounded bg-brand-500/10 text-brand-300 text-[10px] font-semibold">
                          {item.category}
                        </span>
                        <span className="text-[10px] text-emerald-400">{item.salary_or_prize}</span>
                      </div>
                      <h4 className="font-bold text-white">{item.title}</h4>
                      <p className="text-[11px] text-slate-400">{item.organization}</p>
                      <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                        <span className="flex items-center gap-1 text-[10px] text-slate-400">
                          <MapPin className="w-3 h-3 text-brand-400" /> {item.location}
                        </span>
                        <a
                          href={item.application_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-brand-400 hover:text-brand-300 font-semibold flex items-center gap-0.5 text-[11px]"
                        >
                          Apply <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-brand-400 font-medium animate-pulse">
            <Bot className="w-4 h-4" /> AI Agent is searching matching opportunities...
          </div>
        )}
      </div>

      {/* Input Box */}
      <form onSubmit={handleSendMessage} className="flex gap-2">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder="Ask AI e.g. 'Find summer research fellowships or hackathons'..."
          className="flex-1 px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:border-brand-500"
        />
        <button
          type="submit"
          disabled={loading || !inputMessage.trim()}
          className="btn-gradient px-6 py-3 rounded-xl text-sm font-semibold flex items-center gap-2 disabled:opacity-50"
        >
          <Send className="w-4 h-4" /> Send
        </button>
      </form>

    </div>
  );
};

export default AIChatPage;
