"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Send, Bot, User, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { api } from "@/lib/api";

type Message = {
  id: string;
  role: "bot" | "user";
  content: string;
};

export default function Onboarding() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "bot",
      content:
        "Hello! I'm your AI Life Concierge. To personalize your experience, could you tell me a bit about your profession and financial goals?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      router.push("/login");
    }
  }, [router]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    };
    const historyList = messages.map(m => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      // Ensure there is a stable session ID
      let sessionId = localStorage.getItem("chat_session_id");
      if (!sessionId) {
        sessionId = `sess_${Date.now()}`;
        localStorage.setItem("chat_session_id", sessionId);
      }

      const res = await api.post("/chat/message", {
        session_id: sessionId,
        message: userMsg.content,
        history: historyList,
      });
      
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "bot",
        content:
          res.data.response ||
          "I couldn't generate a response. Please check your API keys.",
      };
      setMessages((prev) => [...prev, botMsg]);

      // If the AI flags the profile as complete, auto-redirect to dashboard!
      if (res.data.profile_complete) {
        setTimeout(() => {
          router.push("/dashboard");
        }, 3000); // 3-second delay to let the user read the AI's success message
      }
    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: "bot",
          content: "Error connecting to AI service.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFinish = () => {
    // Navigate to dashboard
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl glass rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[80vh]">
        {/* Header */}
        <div className="p-6 border-b border-white/10 bg-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-sky-500/20 flex items-center justify-center text-sky-400">
              <Bot size={20} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">
                Setup Assistant
              </h2>
              <p className="text-xs text-sky-400">Personalizing your profile</p>
            </div>
          </div>
          <button
            onClick={handleFinish}
            className="text-sm px-4 py-2 rounded-full border border-sky-500/30 text-sky-300 hover:bg-sky-500/20 transition flex items-center gap-2"
          >
            Skip to Dashboard <ArrowRight size={16} />
          </button>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-4 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  msg.role === "user"
                    ? "bg-purple-500/20 text-purple-400"
                    : "bg-sky-500/20 text-sky-400"
                }`}
              >
                {msg.role === "user" ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div
                className={`max-w-[80%] rounded-2xl p-4 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-purple-500/10 border border-purple-500/20 text-purple-50 rounded-tr-none"
                    : "bg-sky-500/10 border border-sky-500/20 text-sky-50 rounded-tl-none"
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-sky-500/20 flex items-center justify-center text-sky-400">
                <Bot size={16} />
              </div>
              <div className="bg-sky-500/10 border border-sky-500/20 rounded-2xl rounded-tl-none p-4 flex gap-1 items-center">
                <span className="w-2 h-2 rounded-full bg-sky-400 animate-bounce"></span>
                <span className="w-2 h-2 rounded-full bg-sky-400 animate-bounce delay-75"></span>
                <span className="w-2 h-2 rounded-full bg-sky-400 animate-bounce delay-150"></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-white/10 bg-black/20">
          <div className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type your response..."
              className="w-full bg-white/5 border border-white/10 rounded-full py-4 pl-6 pr-14 flex-1 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-sky-500/50 focus:ring-1 focus:ring-sky-500/50 transition"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-sky-600 hover:bg-sky-500 flex items-center justify-center text-white disabled:opacity-50 disabled:hover:bg-sky-600 transition"
            >
              <Send
                size={16}
                className={input.trim() ? "translate-x-0.5" : ""}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
