"use client";

import { useEffect, useState } from "react";
import { Filter, Search, Zap, Crosshair, Sparkles } from "lucide-react";

export default function ScreenersPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { api } = await import("@/lib/api");
        const res = await api.get(`/markets/screeners`);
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
    return <div className="p-20 text-center animate-pulse text-purple-600 font-black italic uppercase">Filtering Market Noise...</div>;
  }

  return (
    <div className="p-8 max-w-6xl">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h1 className="text-4xl font-black text-black tracking-tighter uppercase flex items-center gap-3">
            <Filter className="text-purple-600" /> Professional Screeners
          </h1>
          <p className="text-gray-400 mt-2 font-bold tracking-wide italic">Advanced stock discovery based on custom quants</p>
        </div>
        <button className="bg-purple-600 text-white px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-black transition shadow-xl flex items-center gap-2">
           <Sparkles size={16} /> Create Custom Screener
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {data?.screeners?.map((scr: any, i: number) => (
          <div key={i} className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-2xl hover:border-purple-200 transition group cursor-pointer flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-gray-50 rounded-[32px] flex items-center justify-center mb-6 group-hover:bg-purple-100 transition group-hover:scale-110 transform duration-300">
               <Crosshair size={32} className="text-gray-300 group-hover:text-purple-600 transition" />
            </div>
            <h3 className="text-2xl font-black text-black mb-2 italic tracking-tighter group-hover:text-purple-600 transition uppercase">{scr.name}</h3>
            <div className="text-3xl font-black text-purple-600 mb-4 tabular-nums italic">{scr.count} <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest ml-1">Stocks</span></div>
            <p className="text-xs font-bold text-gray-400 leading-relaxed italic mb-8 border-t border-gray-50 pt-6">
              {scr.description}
            </p>
            <button className="mt-auto w-full py-4 border-2 border-dashed border-gray-100 rounded-2xl text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:border-purple-500 group-hover:text-purple-500 transition">
               Run Screener
            </button>
          </div>
        ))}
        
        {/* Ad Card */}
        <div className="bg-gradient-to-br from-purple-600 to-indigo-700 p-10 rounded-[40px] text-white flex flex-col justify-center shadow-2xl relative overflow-hidden">
           <div className="relative z-10">
              <h4 className="font-black text-lg mb-4 italic leading-tight uppercase">Unlock Pro Screener Logic</h4>
              <p className="text-sm font-bold opacity-80 leading-relaxed mb-8 italic">
                 Get access to 35+ premium data points including FII Ownership % and Debt/Equity trend lines.
              </p>
              <button className="bg-white text-purple-600 font-black px-6 py-3 rounded-2xl text-[10px] uppercase tracking-widest hover:bg-black hover:text-white transition">
                 Upgrade to ET Pro
              </button>
           </div>
           <Zap size={100} className="absolute -right-10 -bottom-10 opacity-10 rotate-12" />
        </div>
      </div>
    </div>
  );
}
