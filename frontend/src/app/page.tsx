"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ArrowRight, Brain, TrendingUp, Newspaper } from "lucide-react";

export default function LandingPage() {
  const router = useRouter();
  const heroRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(
      ".hero-text",
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power3.out" },
    ).fromTo(
      ".feature-card",
      { y: 30, opacity: 0, scale: 0.9 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "back.out(1.7)",
      },
      "-=0.4",
    );
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 sm:p-24 overflow-hidden relative">
      <div
        ref={heroRef}
        className="w-full max-w-5xl mx-auto text-center space-y-8 z-10"
      >
        <div className="hero-text inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-sky-500/30 text-sky-400 text-sm font-medium mb-4">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-sky-500"></span>
          </span>
          Next-Gen AI Intelligence
        </div>

        <h1 className="hero-text text-5xl sm:text-7xl font-bold tracking-tight text-white mb-6">
          Your Life, <br />
          <span className="gradient-text">Masterfully Orchestrated.</span>
        </h1>

        <p className="hero-text text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          AI Life Concierge combines dynamic market intelligence, personalized
          news, and intelligent decision-making into one unified, beautifully
          designed system.
        </p>

        <div className="hero-text pt-8">
          <button
            onClick={() => router.push("/login")}
            className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 text-base font-semibold text-white transition-all duration-300 bg-sky-600 border border-sky-500 rounded-full hover:bg-sky-500 hover:shadow-[0_0_40px_rgba(56,189,248,0.4)]"
          >
            Start Your Journey
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      <div
        ref={cardsRef}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mx-auto mt-24 z-10"
      >
        <div className="feature-card glass rounded-2xl p-6 transition-all duration-300 hover:glass-hover">
          <div className="w-12 h-12 rounded-xl bg-sky-500/20 flex items-center justify-center mb-4 text-sky-400">
            <TrendingUp size={24} />
          </div>
          <h3 className="text-xl font-semibold mb-2 text-white">
            Financial Insights
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Real-time market analysis tailored to your specific risk profile and
            financial goals.
          </p>
        </div>

        <div className="feature-card glass rounded-2xl p-6 transition-all duration-300 hover:glass-hover">
          <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-4 text-purple-400">
            <Newspaper size={24} />
          </div>
          <h3 className="text-xl font-semibold mb-2 text-white">
            Curated News
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            A personalized intelligence feed summarizing exactly what you need
            to know today.
          </p>
        </div>

        <div className="feature-card glass rounded-2xl p-6 transition-all duration-300 hover:glass-hover">
          <div className="w-12 h-12 rounded-xl bg-teal-500/20 flex items-center justify-center mb-4 text-teal-400">
            <Brain size={24} />
          </div>
          <h3 className="text-xl font-semibold mb-2 text-white">
            Decision Engine
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Ask complex questions. Get data-backed, personalized AI
            recommendations instantly.
          </p>
        </div>
      </div>

      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-sky-600/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
    </div>
  );
}
