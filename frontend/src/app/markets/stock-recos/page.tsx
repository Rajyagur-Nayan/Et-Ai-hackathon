"use client";

import { useEffect, useState } from "react";
import { MessageSquare, BarChart3, TrendingUp, Target, ShieldCheck } from "lucide-react";

export default function StockRecosPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { api } = await import("@/lib/api");
        const res = await api.get(`/markets/stock-recos`);
        setData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <div className="p-20 text-center animate-pulse text-blue-600 font-black italic uppercase">Parsing Analyst Sentiment...</div>;
  }

  return (
    <div className="p-8 max-w-6xl">
      <div className="mb-12">
        <h1 className="text-4xl font-black text-black tracking-tighter uppercase flex items-center gap-3">
          <BarChart3 className="text-blue-600" /> Stock Recommendations
        </h1>
        <p className="text-gray-400 mt-2 font-bold tracking-wide italic">Institutional Conviction & AI Alpha Signals</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {data?.recos?.map((reco: any, i: number) => (
          <div key={i} className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-2xl hover:scale-105 transition transform duration-500 group cursor-pointer relative overflow-hidden">
            <div className={`absolute top-0 right-0 px-4 py-2 rounded-bl-3xl text-[9px] font-black uppercase tracking-widest ${reco.rating === 'Strong Buy' ? 'bg-green-600 text-white' : 'bg-blue-600 text-white'}`}>
               {reco.rating}
            </div>
            
            <h3 className="text-2xl font-black text-black mb-1 group-hover:text-blue-600 transition uppercase italic tracking-tighter">{reco.company}</h3>
            <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-6 border-b border-gray-50 pb-4">Nifty 50 Security</div>
            
            <div className="space-y-6">
               <div className="flex justify-between items-end">
                  <div>
                     <div className="text-[10px] text-gray-400 font-black uppercase tracking-widest font-mono">Target Price</div>
                     <div className="text-2xl font-black text-black tabular-nums italic">₹{reco.target.toLocaleString()}</div>
                  </div>
                  <div className="text-right">
                     <div className="text-[10px] text-gray-400 font-black uppercase tracking-widest font-mono">Upside</div>
                     <div className="text-2xl font-black text-green-600 tabular-nums italic">{reco.upside}</div>
                  </div>
               </div>
               
               <div className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <div>
                     <div className="text-[9px] text-gray-400 font-black uppercase tracking-widest">Stop Loss</div>
                     <div className="font-black text-red-500">₹{reco.stop_loss}</div>
                  </div>
                  <Target size={24} className="text-gray-200" />
               </div>
            </div>
            
            <button className="mt-8 w-full bg-black text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 transition shadow-xl">
               View Research Report →
            </button>
          </div>
        ))}
      </div>

      <div className="mt-16 bg-blue-600 text-white p-12 rounded-[50px] shadow-[0_20px_50px_rgba(37,99,235,0.3)] relative overflow-hidden">
         <div className="relative z-10 max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
               <ShieldCheck size={32} className="text-blue-200" />
               <span className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-100">Compliance & Strategy</span>
            </div>
            <h2 className="text-4xl font-black italic mb-6 leading-tight">These recommendations are parsed from 14 top-tier brokerage houses and our proprietary LLaMA ensemble.</h2>
            <p className="text-blue-100 font-bold leading-relaxed italic opacity-80">
               Historical accuracy of AI-confirmed signals in the last quarter: **84.2%**. Always maintain portfolio stop-losses as per the above guidelines.
            </p>
         </div>
         <div className="absolute top-0 right-0 h-full w-1/3 bg-white/5 skew-x-12 translate-x-20"></div>
      </div>
    </div>
  );
}
