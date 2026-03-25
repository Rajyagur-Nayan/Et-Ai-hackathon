"use client";

import { useState } from "react";
import { MessageSquare, X, Send, Bot } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<{ role: string; text: string }[]>([
    { role: "bot", text: "ET AI Concierge initialized. How can I assist your portfolio today?" },
  ]);

  const toggle = () => {
    setIsOpen(!isOpen);
  };

  const sendMsg = async () => {
    if (!input.trim()) return;
    const currentInput = input;
    setMsgs((prev) => [...prev, { role: "user", text: currentInput }]);
    setInput("");

    try {
      const { api } = await import("@/lib/api");
      const res = await api.post("/chat/message", { message: currentInput });
      if (res.data && res.data.response) {
        setMsgs((prev) => [...prev, { role: "bot", text: res.data.response }]);
      }
    } catch (e) {
      setMsgs((prev) => [
        ...prev,
        { role: "bot", text: "Error connecting to Intelligence Engine. Please try again." },
      ]);
    }
  };

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggle}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-black border border-[#333] hover:border-[#00ff9c] flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.8)] z-50 text-white transition-colors"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
            className="fixed bottom-24 right-6 w-[360px] h-[500px] bg-[#0a0a0a] rounded-2xl overflow-hidden flex flex-col z-50 shadow-2xl border border-[#222]"
          >
            {/* Header */}
            <div className="p-4 border-b border-[#222] bg-[#111] flex items-center gap-3 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#00ff9c] to-[#00ff9c]/20"></div>
              <div className="bg-black border border-[#333] p-2 rounded-lg text-[#00ff9c]">
                <Bot size={18} />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm tracking-wide">
                  Intelligence Engine
                </h3>
                <p className="text-xs text-[#00ff9c] flex items-center gap-1 font-mono">
                  <span className="w-1.5 h-1.5 bg-[#00ff9c] rounded-full animate-pulse"></span> Online
                </p>
              </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 font-sans text-sm">
              {msgs.map((m, i) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={i}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] p-3.5 rounded-2xl leading-relaxed ${
                      m.role === "user"
                        ? "bg-[#222] text-white rounded-tr-sm border border-[#333]"
                        : "bg-[#111] text-gray-200 rounded-tl-sm border border-[#222]"
                    }`}
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Input Area */}
            <div className="p-3 bg-[#111] border-t border-[#222]">
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendMsg()}
                  placeholder="Ask for insights..."
                  className="w-full bg-black border border-[#333] rounded-xl py-3 pl-4 pr-12 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#00ff9c] transition-colors"
                />
                <button
                  onClick={sendMsg}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-[#222] rounded-lg text-white hover:bg-[#333] hover:text-[#00ff9c] transition-all"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
