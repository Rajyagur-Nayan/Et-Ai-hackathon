"use client";

import { Zap, ShieldCheck, AlertTriangle, Fingerprint } from "lucide-react";

export default function TechnicalSignalsPage() {
  const signals = [
    { name: "RELIANCE", signal: "Strong Buy", strength: "94%", indicator: "RSI Oversold + Golden Cross" },
    { name: "TCS", signal: "Neutral", strength: "52%", indicator: "Consolidating near 200 EMA" },
    { name: "INFY", signal: "Sell", strength: "81%", indicator: "Bearish Engulfing on Daily" },
    { name: "HDFC BANK", signal: "Buy", strength: "76%", indicator: "Support Bounce at 1450" },
  ];

  return (
    <div className="p-8 max-w-6xl">
      <div className="mb-10">
        <h1 className="text-4xl font-black text-black tracking-tighter uppercase flex items-center gap-3">
          <Zap className="text-amber-500 fill-amber-500" /> Technical Signals
        </h1>
        <p className="text-gray-400 mt-2 font-bold tracking-wide">AI-Driven Quantitative Analysis</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {signals.map((s, i) => (
          <div key={i} className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-2xl hover:shadow-red-100 transition duration-500 group">
            <div className="flex justify-between items-center mb-6">
               <h3 className="text-2xl font-black text-black">{s.name}</h3>
               <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${s.signal === 'Strong Buy' || s.signal === 'Buy' ? 'bg-green-100 text-green-600' : s.signal === 'Sell' ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-500'}`}>
                 {s.signal}
               </span>
            </div>
            
            <div className="space-y-4">
               <div className="flex justify-between items-center text-sm font-bold">
                  <span className="text-gray-400 uppercase tracking-widest text-[9px]">Signal Strength</span>
                  <span className="text-black">{s.strength}</span>
               </div>
               <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-red-500 h-full" style={{ width: s.strength }}></div>
               </div>
               <div className="pt-4 border-t border-gray-50 flex items-center gap-2 text-xs font-bold text-gray-600 italic">
                  <ShieldCheck size={14} className="text-blue-500" />
                  Reason: {s.indicator}
               </div>
            </div>
            
            <button className="mt-8 w-full py-4 border-2 border-dashed border-gray-200 rounded-2xl text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:border-red-500 group-hover:text-red-500 transition">
              View Detailed Technical Chart
            </button>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-black text-white p-10 rounded-[50px] flex flex-col md:flex-row items-center justify-between gap-8 border-4 border-red-500">
         <div className="max-w-md">
            <div className="flex items-center gap-2 text-red-500 mb-4">
               <AlertTriangle size={24} />
               <span className="font-black uppercase tracking-widest text-xs">Risk Warning</span>
            </div>
            <h2 className="text-3xl font-black mb-4 leading-tight">Quant Signals are meant for educational purposes.</h2>
            <p className="text-gray-400 font-bold italic leading-relaxed">
              Our LLaMA-3 model processes 50+ technical indicators every second to highlight potential breakout zones. Always verify with your financial advisor.
            </p>
         </div>
         <div className="flex flex-col items-center">
            <Fingerprint size={80} className="text-red-500 mb-4 opacity-50" />
            <div className="text-[10px] font-bold uppercase tracking-widest text-center">Biometric AI Authorization<br/><span className="text-xs text-[#00b386]">VERIFIED</span></div>
         </div>
      </div>
    </div>
  );
}
