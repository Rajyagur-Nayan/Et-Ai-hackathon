"use client";

import { useEffect, useState } from "react";
import { Newspaper, TrendingUp, Clock, Globe, ArrowRight } from "lucide-react";

export default function MarketNewsPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { api } = await import("@/lib/api");
        // Reusing dashboard news logic or simple mock for now
        const res = await api.get(`/markets/dashboard`);
        setData(res.data.news || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <div className="p-20 text-center animate-pulse text-red-500 font-black italic uppercase">Aggregating Market Intelligence...</div>;
  }

  return (
    <div className="p-8 max-w-4xl">
      <div className="mb-12">
        <h1 className="text-4xl font-black text-black tracking-tighter uppercase flex items-center gap-3">
          <Newspaper className="text-red-500" /> Market Intelligence
        </h1>
        <p className="text-gray-400 mt-2 font-bold tracking-wide italic">Live Breaking News & Analyst Commentary</p>
      </div>

      <div className="space-y-10">
        {data?.map((news: any, i: number) => (
          <div key={i} className="group cursor-pointer flex gap-10 items-start border-b border-gray-100 pb-10 last:border-0">
             <div className="flex-1">
                <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-3">
                   <Clock size={14} className="text-red-500" /> 2 HOURS AGO
                   <span className="bg-gray-100 px-2 py-1 rounded italic">Top News</span>
                </div>
                <h2 className="text-2xl font-black text-black leading-tight group-hover:text-red-500 transition mb-4 italic uppercase tracking-tighter">
                   {news.title}
                </h2>
                <p className="text-gray-500 font-bold text-sm leading-relaxed italic opacity-80 line-clamp-2 mb-6">
                   {news.summary || "Stocks and indices showed relative strength during the mid-morning session as institutional accumulation increased in Large-cap banks."}
                </p>
                <div className="flex items-center gap-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                   <span className="text-blue-600">RELIANCE</span>
                   <span className="text-green-500">POSITIVE SENTIMENT</span>
                   <button className="flex items-center gap-1 group-hover:translate-x-2 transition transform">Read Full <ArrowRight size={14}/></button>
                </div>
             </div>
             <div className="w-56 h-36 bg-gray-100 rounded-[32px] overflow-hidden shadow-xl group-hover:scale-105 transition flex-shrink-0">
                <img src={`https://images.unsplash.com/photo-${1611974789855 + i}-9c2a0a7236a3?q=80&w=400&auto=format&fit=crop`} className="w-full h-full object-cover group-hover:opacity-80 transition" />
             </div>
          </div>
        ))}
      </div>

      <div className="mt-20 p-12 bg-black text-white rounded-[60px] relative overflow-hidden border-4 border-red-500">
         <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
            <Globe size={100} className="text-white opacity-20 animate-spin-slow" />
            <div className="text-center md:text-left">
               <h2 className="text-4xl font-black italic mb-4 leading-tight uppercase tracking-tighter">Stay Global, Trade Local.</h2>
               <p className="text-gray-400 font-bold italic leading-relaxed text-lg">
                  Subscribe to our world-wide newsletter used by 12M+ traders to stay ahead of the curve.
               </p>
               <button className="mt-8 bg-red-600 text-white font-black px-12 py-4 rounded-2xl text-xs uppercase tracking-widest hover:bg-white hover:text-red-500 transition shadow-[0_0_30px_rgba(239,68,68,0.5)]">
                  Unlock News Unlimited
               </button>
            </div>
         </div>
      </div>
    </div>
  );
}
