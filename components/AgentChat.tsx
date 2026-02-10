
import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types';
import { sendMessageToOracle } from '../services/geminiService';
import { Send, Sparkles, Loader2 } from 'lucide-react';

const AgentChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'model', 
      text: "Welcome to the kitchen. You're looking for answers, but you already know them. What's on your mind?",
      timestamp: new Date() 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: Message = { role: 'user', text: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const oracleResponse = await sendMessageToOracle(input);
      setMessages(prev => [...prev, { role: 'model', text: oracleResponse || '...', timestamp: new Date() }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'model', text: "The signal is weak. Agent interference detected.", timestamp: new Date() }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[70vh] border border-[#00FF41] bg-black shadow-[0_0_30px_rgba(0,255,65,0.05)]">
      <div className="p-3 border-b border-[#00FF41]/30 flex justify-between items-center bg-[#00FF41]/5">
        <div className="flex items-center space-x-2">
          <Sparkles size={16} />
          <span className="font-bold tracking-widest text-xs">THE_ORACLE.v3</span>
        </div>
        <div className="flex space-x-1">
          <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
          <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
          <div className="w-2 h-2 rounded-full bg-green-500"></div>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 font-mono text-sm scroll-smooth">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 border ${m.role === 'user' ? 'border-[#00FF41]/50 bg-[#00FF41]/10 text-[#00FF41]' : 'border-white/20 bg-white/5 text-white'}`}>
              <div className="text-[10px] opacity-40 mb-1 font-bold">{m.role.toUpperCase()}</div>
              <div className="whitespace-pre-wrap">{m.text}</div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
             <div className="p-3 border border-white/20 bg-white/5 flex items-center space-x-2">
                <Loader2 className="animate-spin" size={14} />
                <span className="text-xs italic">Decoding thoughts...</span>
             </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSend} className="p-4 border-t border-[#00FF41]/30 flex space-x-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about the Source..."
          className="bg-transparent border border-[#00FF41]/30 flex-1 px-3 py-2 text-[#00FF41] outline-none focus:border-[#00FF41] transition-colors placeholder:text-[#00FF41]/30"
        />
        <button 
          type="submit"
          disabled={isLoading}
          className="bg-[#00FF41] text-black px-4 py-2 font-bold hover:shadow-[0_0_15px_#00FF41] transition-all disabled:opacity-50"
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  );
};

export default AgentChat;
