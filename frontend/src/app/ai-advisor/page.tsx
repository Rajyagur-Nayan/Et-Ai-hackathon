"use client";

import { useState } from "react";
import { Send, Bot, User, ShieldAlert, TrendingUp, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import { api } from "@/lib/api";

export default function AIAdvisorFull() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { role: "assistant", content: "I am ET's Advanced Financial AI. I have full context of your portfolio, active market trends, and risk profile. How can I augment your investment strategy today?" }
  ]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setLoading(true);

    try {
      const res = await api.post(`/chat/message`, {
        session_id: "tester",
        message: userMsg,
        history: messages
      });
      setMessages(prev => [...prev, { role: "assistant", content: res.data.response }]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: "assistant", content: "Network Error: Could not reach the AI Engine." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen bg-black text-white font-sans flex flex-col overflow-hidden">
      <Navbar userType={"investor"} />

      <main className="flex-grow flex w-full max-w-[1400px] mx-auto overflow-hidden">
        
        {/* Sidebar Context */}
        <div className="w-80 hidden lg:flex flex-col border-r border-gray-800 p-6 overflow-y-auto">
           <h2 className="text-sm font-bold tracking-widest uppercase text-gray-500 mb-6 flex items-center gap-2">
             <Bot size={18}/> Engine Context
           </h2>
           
           <div className="space-y-6">
             <div className="bg-[#111] p-4 rounded-xl border border-gray-800">
               <h3 className="text-sky-400 font-bold text-xs uppercase mb-2">Active Data Streams</h3>
               <ul className="text-sm text-gray-300 space-y-2">
                 <li className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-500"></div>NSE Live Feed</li>
                 <li className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-500"></div>Global Macro News</li>
                 <li className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-500"></div>Alpha Vantage API</li>
               </ul>
             </div>

             <div className="bg-[#111] p-4 rounded-xl border border-gray-800">
               <h3 className="text-purple-400 font-bold text-xs uppercase mb-2">Capabilities</h3>
               <div className="flex flex-wrap gap-2">
                 <span className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded">Portfolio Audit</span>
                 <span className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded">Risk Assessment</span>
                 <span className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded">Stock Screening</span>
                 <span className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded">Tax Optimization</span>
               </div>
             </div>
             
             <div className="mt-auto pt-6">
                <p className="text-xs text-gray-600 flex items-start gap-2">
                  <ShieldAlert size={14} className="flex-shrink-0 mt-0.5"/>
                  AI outputs are probabilistic. Always verify financial data before executing trades.
                </p>
             </div>
           </div>
        </div>

        {/* Chat Interface */}
        <div className="flex-grow flex flex-col bg-[#0a0a0a] relative">
          <div className="flex-grow overflow-y-auto p-6 lg:p-10 space-y-8 scroll-smooth hide-scrollbar pb-32">
            
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-4 max-w-4xl mx-auto ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg border ${msg.role === 'user' ? 'bg-sky-600 border-sky-400' : 'bg-gradient-to-br from-purple-600 to-blue-600 border-purple-400'}`}>
                  {msg.role === 'user' ? <User size={20}/> : <Sparkles size={20}/>}
                </div>
                <div className={`p-4 rounded-2xl text-[15px] leading-relaxed max-w-[85%] shadow-sm ${msg.role === 'user' ? 'bg-gray-800 text-gray-100 rounded-tr-none' : 'bg-[#1a1a1a] border border-gray-800 text-gray-200 rounded-tl-none'}`}>
                  {msg.content}
                </div>
              </div>
            ))}
            
            {loading && (
               <div className="flex gap-4 max-w-4xl mx-auto">
                 <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center border border-purple-400 shadow-lg">
                   <Sparkles size={20} className="animate-spin text-white"/>
                 </div>
                 <div className="p-4 rounded-2xl bg-[#1a1a1a] border border-gray-800 rounded-tl-none flex items-center gap-2">
                   <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                   <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-150"></div>
                   <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-300"></div>
                 </div>
               </div>
            )}
          </div>

          {/* Input Area */}
          <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black via-[#0a0a0a] to-transparent pt-10 pb-6 px-6 lg:px-10">
            <div className="max-w-4xl mx-auto relative">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Ask about markets, request stock analysis, or review your portfolio..."
                className="w-full bg-[#111] border border-gray-700 hover:border-gray-500 focus:border-sky-500 text-white rounded-2xl pl-6 pr-16 py-4 outline-none transition shadow-2xl"
              />
              <button 
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                className="absolute right-3 top-2.5 bg-sky-600 hover:bg-sky-500 disabled:bg-gray-800 text-white p-2 rounded-xl transition"
              >
                <Send size={18}/>
              </button>
            </div>
            <p className="text-center text-[10px] text-gray-600 mt-3 uppercase tracking-widest font-bold">Powered by LLaMA 3.3 Versatile Engine</p>
          </div>
        </div>

      </main>
    </div>
  );
}
