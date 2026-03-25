"use client";

import { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send } from "lucide-react";
import { api } from "@/lib/api";

type Message = { role: "user" | "bot"; text: string };

export default function ConciergeChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // F1: Bubble appears after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowBubble(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const initChat = async () => {
        setIsTyping(true);
        try {
          // Feature 7: Session memory
          let sessionId = localStorage.getItem("et_session_id");
          if (!sessionId) {
            sessionId = crypto.randomUUID();
            localStorage.setItem("et_session_id", sessionId);
          }

          const profileRes = await api
            .get(`/profile/${sessionId}`)
            .catch(() => null);
          const isReturning = profileRes?.data?.profile_complete;

          if (isReturning) {
            setMessages([
              {
                role: "bot",
                text: "Welcome back! I have your profile saved. I am preparing your personalized ET dashboard...",
              },
            ]);
            setTimeout(() => {
              window.location.href = "/dashboard";
            }, 2000);
          } else {
            setMessages([
              {
                role: "bot",
                text: "Hi! I am your ET Guide. What brings you to The Economic Times today? Are you here to follow markets, plan investments, or catch up on business news?",
              },
            ]);
          }
        } catch (e) {
          console.error(e);
        } finally {
          setIsTyping(false);
        }
      };
      initChat();
    }
  }, [isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const currentInput = input;
    setMessages((prev) => [...prev, { role: "user", text: currentInput }]);
    setInput("");
    setIsTyping(true);

    try {
      const sessionId = localStorage.getItem("et_session_id") || "test_session";
      const res = await api.post("/chat/message", {
        session_id: sessionId,
        message: currentInput,
        history: messages,
      });

      setMessages((prev) => [
        ...prev,
        { role: "bot", text: res.data.response },
      ]);

      if (res.data.profile_complete) {
        localStorage.setItem(
          "et_onboarding",
          JSON.stringify(res.data.onboarding),
        );
        setTimeout(() => {
          window.location.href = "/dashboard";
        }, 3000);
      }
    } catch (e) {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "Error connecting to ET AI Concierge." },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  if (!showBubble) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-3 bg-[#E51937] hover:bg-[#c2142d] text-white p-4 rounded-full shadow-2xl transition-transform hover:scale-105"
        >
          <div className="flex flex-col items-start hidden sm:flex mr-2">
            <span className="text-xs font-bold text-white/80 uppercase tracking-wider">
              ET Guide
            </span>
            <span className="text-sm font-medium">Hi! I am your ET Guide</span>
          </div>
          <MessageSquare size={28} />
        </button>
      )}

      {isOpen && (
        <div className="w-[380px] h-[550px] max-h-[80vh] max-w-[90vw] bg-gray-900/95 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5">
          {/* Header */}
          <div className="bg-[#E51937] p-4 flex justify-between items-center text-white shadow-md z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#E51937] font-bold text-xl shadow-inner">
                ET
              </div>
              <div>
                <h3 className="font-bold text-lg leading-tight">
                  ET Concierge
                </h3>
                <p className="text-xs text-white/80 font-medium">
                  Always here to help
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="text-xs font-bold px-2 py-1 bg-white/20 rounded hover:bg-white/30 transition">
                EN | हिं
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="hover:bg-white/20 p-2 rounded-full transition"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Chat Body */}
          <div className="flex-1 p-5 overflow-y-auto space-y-5 custom-scrollbar">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] p-3.5 rounded-2xl text-[15px] leading-relaxed shadow-sm ${
                    msg.role === "user"
                      ? "bg-[#E51937] text-white rounded-br-none"
                      : "bg-gray-800 border border-white/5 text-gray-100 rounded-bl-none"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-800 border border-white/5 p-4 rounded-2xl rounded-bl-none flex items-center gap-1.5 shadow-sm">
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-75"></div>
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-150"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-gray-900 border-t border-white/10 relative z-10">
            <div className="relative">
              <input
                type="text"
                value={input}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                disabled={isTyping}
                className="w-full bg-gray-800 border border-white/10 rounded-full py-3.5 pl-5 pr-12 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#E51937] transition-colors"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center bg-[#E51937] hover:bg-[#c2142d] text-white rounded-full transition disabled:opacity-50"
              >
                <Send size={15} className="ml-0.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
