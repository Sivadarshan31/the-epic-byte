import React, { useState } from 'react';
import { motion } from 'framer-motion';
import aiService from '../services/aiService';

import ChatWindow from '../components/AI/ChatWindow';
import ChatInput from '../components/AI/ChatInput';
import SuggestedPrompts from '../components/AI/SuggestedPrompts';

import { Bot, Sparkles, Trash2 } from 'lucide-react';

export const AIAssistant = () => {
  const [messages, setMessages] = useState([
    {
      sender: 'agent',
      text: "Hi! I'm your Career AI Assistant. Ask me about jobs, internships, hackathons, scholarships, or research funding.",
      results: [],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastUserMessage, setLastUserMessage] = useState('');

  const handleSendMessage = async (userText) => {
    if (!userText || loading) return;

    setError(null);
    setLastUserMessage(userText);

    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Append user message
    const userMessageObj = {
      sender: 'user',
      text: userText,
      timestamp: timeStr
    };

    setMessages((prev) => [...prev, userMessageObj]);
    setLoading(true);

    try {
      const response = await aiService.chat(userText);

      const agentMessageObj = {
        sender: 'agent',
        text: response.answer || "Here are the top matches I found for your request:",
        results: response.results || [],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, agentMessageObj]);
    } catch (err) {
      console.error('AI Chat Error:', err);
      setError(err.response?.data?.message || err.message || 'Failed to connect to AI service. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClearSession = () => {
    setMessages([
      {
        sender: 'agent',
        text: "Hi! I'm your Career AI Assistant. Ask me about jobs, internships, hackathons, scholarships, or research funding.",
        results: [],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
    setError(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="max-w-4xl mx-auto space-y-5 pb-12"
    >
      {/* Top Header Banner */}
      <div className="glass-card p-5 rounded-3xl border border-slate-800 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-brand-600 via-purple-600 to-indigo-500 flex items-center justify-center text-white shadow-glow">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
              AI Career Assistant <Sparkles className="w-4 h-4 text-brand-400" />
            </h1>
            <p className="text-xs text-slate-400">
              Autonomous opportunity agent powered by semantic matching
            </p>
          </div>
        </div>

        <button
          onClick={handleClearSession}
          className="p-2.5 rounded-xl glass-card border border-slate-800 text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors flex items-center gap-1.5 text-xs font-medium"
          title="Clear Conversation History"
        >
          <Trash2 className="w-4 h-4" />
          <span className="hidden sm:inline">Clear Chat</span>
        </button>
      </div>

      {/* Suggested Prompts Bar */}
      <SuggestedPrompts
        onSelectPrompt={handleSendMessage}
        disabled={loading}
      />

      {/* Main Interactive Chat Window */}
      <ChatWindow
        messages={messages}
        loading={loading}
        error={error}
        onRetry={() => handleSendMessage(lastUserMessage)}
      />

      {/* Message Input Box */}
      <ChatInput
        onSendMessage={handleSendMessage}
        loading={loading}
      />
    </motion.div>
  );
};

export default AIAssistant;
