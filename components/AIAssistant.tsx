
import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';
import { getGeminiResponse } from '../services/geminiService';

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: "Welcome. I'm Vishveshvar's digital twin. How can I assist you with his portfolio today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const botResponse = await getGeminiResponse(userMsg);
    setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-yellow-400 text-black p-4 rounded-sm shadow-2xl hover:scale-110 transition-transform flex items-center gap-2 group border border-yellow-300"
        >
          <Bot className="w-6 h-6" />
        </button>
      ) : (
        <div className="bg-[#1a1d23] rounded-sm shadow-2xl w-[350px] max-w-[90vw] flex flex-col overflow-hidden border border-white/10 h-[500px]">
          {/* Header */}
          <div className="bg-yellow-400 p-4 text-black flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5" />
              <span className="font-bold text-xs uppercase tracking-widest">Agent Vishva</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-black/10 p-1 rounded transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[#0f1115] custom-scrollbar">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] px-4 py-3 rounded-sm text-xs leading-relaxed ${
                  msg.role === 'user' ? 'bg-yellow-400 text-black font-medium' : 'bg-[#1a1d23] text-slate-300 border border-white/5'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-[#1a1d23] text-slate-500 px-4 py-2 rounded-sm text-[10px] animate-pulse">
                  THINKING...
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 bg-[#1a1d23] border-t border-white/10 flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Inquire about projects..."
              className="flex-1 text-xs bg-[#0f1115] border border-white/5 rounded-sm px-4 py-3 focus:border-yellow-400/50 outline-none text-white transition-all placeholder:text-slate-600"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading}
              className="bg-yellow-400 text-black p-3 rounded-sm hover:bg-yellow-500 disabled:opacity-50 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIAssistant;
