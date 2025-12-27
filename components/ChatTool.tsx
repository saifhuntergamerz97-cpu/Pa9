
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Message } from '../types';

const ChatTool: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Hello! I'm TweakAI's smart assistant. How can I help you today?", timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<any>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = { role: 'user', text: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      // Initialize chat if not exists
      if (!chatRef.current) {
        chatRef.current = ai.chats.create({
          model: 'gemini-3-flash-preview',
          config: {
            systemInstruction: "You are TweakAI's smart assistant, a helpful, professional, and concise AI helper. You specialize in explaining concepts, assisting with creative writing, and helping users use the other tools on this platform (Video Gen, Image Studio, Voice Lab)."
          }
        });
      }

      const response = await chatRef.current.sendMessage({ message: input });
      const modelText = response.text || "I'm sorry, I couldn't process that.";
      
      setMessages(prev => [...prev, { role: 'model', text: modelText, timestamp: new Date() }]);
    } catch (err: any) {
      setMessages(prev => [...prev, { role: 'model', text: "Error: " + (err.message || "Failed to connect to the AI."), timestamp: new Date() }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto h-[calc(100vh-180px)] flex flex-col animate-fadeIn">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Smart Assistant</h2>
          <p className="text-slate-500">Brainstorm ideas or get help with your creative workflow.</p>
        </div>
        <button 
          onClick={() => { setMessages([{ role: 'model', text: "Context cleared. How can I help?", timestamp: new Date() }]); chatRef.current = null; }}
          className="text-xs font-bold text-slate-400 hover:text-red-500 transition-colors"
        >
          <i className="fa-solid fa-trash-can mr-1"></i> CLEAR CHAT
        </button>
      </div>

      <div className="flex-1 bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
        <div ref={scrollRef} className="flex-1 p-6 overflow-y-auto space-y-6 scroll-smooth">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] flex ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} items-end`}>
                <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs ${
                  msg.role === 'user' ? 'bg-indigo-600 text-white ml-2' : 'bg-amber-100 text-amber-700 mr-2'
                }`}>
                  <i className={msg.role === 'user' ? 'fa-solid fa-user' : 'fa-solid fa-robot'}></i>
                </div>
                <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                  ? 'bg-indigo-600 text-white rounded-br-none' 
                  : 'bg-slate-100 text-slate-800 rounded-bl-none border border-slate-200/50'
                }`}>
                  {msg.text}
                </div>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="flex items-end">
                <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 mr-2 flex items-center justify-center text-xs">
                  <i className="fa-solid fa-robot"></i>
                </div>
                <div className="bg-slate-100 p-4 rounded-2xl rounded-bl-none border border-slate-200/50">
                  <div className="flex space-x-1.5">
                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-100"></div>
                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-200"></div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-200">
          <div className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type your question here..."
              className="w-full bg-white border border-slate-200 rounded-2xl py-4 pl-6 pr-20 text-sm focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || loading}
              className={`absolute right-2 p-3 rounded-xl transition-all ${
                !input.trim() || loading
                ? 'text-slate-300'
                : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-600/20'
              }`}
            >
              <i className="fa-solid fa-paper-plane"></i>
            </button>
          </div>
          <p className="text-[10px] text-slate-400 text-center mt-3 tracking-wide">
            Powered by Gemini 3 Flash • Fast, accurate, and creative.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChatTool;
