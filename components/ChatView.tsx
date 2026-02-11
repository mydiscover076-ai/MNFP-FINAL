
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Loader2 } from 'lucide-react';
import { ChatMessage } from '../types';
import { getGeminiAdvisorResponse } from '../services/geminiService';

const ChatView: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', parts: 'မင်္ဂလာပါ။ MNFP Business Advisor မှ ကြိုဆိုပါတယ်။ သင့်လုပ်ငန်းအတွက် ဘယ်လိုကူညီပေးရမလဲ?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage: ChatMessage = { role: 'user', parts: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const responseText = await getGeminiAdvisorResponse(input, messages);
      setMessages(prev => [...prev, { role: 'model', parts: responseText || "Sorry, I couldn't process that." }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', parts: "Error: Could not connect to the MNFP AI. Please check your connection." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-16rem)] flex flex-col animate-in fade-in duration-500">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <Bot size={24} className="text-white" />
        </div>
        <div>
          <h2 className="text-xl font-black italic tracking-tighter">AI ADVISOR</h2>
          <p className="flex items-center gap-1 text-emerald-400 text-[10px] font-bold uppercase tracking-widest">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
            Online • Powered by Gemini
          </p>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-4 pr-2 mb-4 scroll-smooth"
      >
        {messages.map((msg, i) => (
          <div 
            key={i} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2`}
          >
            <div className={`max-w-[85%] p-4 rounded-3xl text-sm ${
              msg.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-tr-none shadow-lg shadow-indigo-600/10' 
                : 'bg-zinc-900 border border-white/5 rounded-tl-none'
            }`}>
              {msg.parts}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start animate-pulse">
            <div className="bg-zinc-900 border border-white/5 p-4 rounded-3xl rounded-tl-none flex items-center gap-2">
              <Loader2 size={16} className="animate-spin text-indigo-400" />
              <span className="text-xs text-zinc-500 font-bold uppercase tracking-widest">Thinking...</span>
            </div>
          </div>
        )}
      </div>

      <div className="glass p-2 rounded-[2rem] flex items-center gap-2 focus-within:border-indigo-500/50 transition-colors">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask anything about business..."
          className="flex-1 bg-transparent border-none outline-none px-4 py-3 text-sm placeholder:text-zinc-600"
        />
        <button 
          onClick={handleSend}
          disabled={loading}
          className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center hover:bg-zinc-200 active:scale-95 transition-all disabled:opacity-50"
        >
          <Send size={18} fill="currentColor" />
        </button>
      </div>
      
      <p className="text-[9px] text-zinc-600 text-center mt-3 font-medium uppercase tracking-[0.2em]">
        MNFP AI can make mistakes. Verify critical business data.
      </p>
    </div>
  );
};

export default ChatView;
