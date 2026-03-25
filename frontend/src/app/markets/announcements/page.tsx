"use client";

import { useEffect, useState } from "react";
import { MessageSquare, Bell, Clock, ArrowRight } from "lucide-react";

export default function AnnouncementsPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { api } = await import("@/lib/api");
        const res = await api.get(`/markets/announcements`);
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
    return <div className="p-20 text-center animate-pulse text-gray-400 font-black tracking-widest uppercase italic">Monitoring Exchange Feeds...</div>;
  }

  return (
    <div className="p-8 max-w-4xl">
      <div className="mb-10">
        <h1 className="text-4xl font-black text-black tracking-tighter uppercase flex items-center gap-3 italic">
          <Bell className="text-red-600 animate-bounce" /> Exchange Filings
        </h1>
        <p className="text-gray-400 mt-2 font-bold tracking-wide uppercase text-xs tracking-[0.2em]">Real-time regulatory disclosures</p>
      </div>

      <div className="space-y-6">
         {data?.latest?.map((item: any, i: number) => (
            <div key={i} className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-xl hover:shadow-2xl transition group flex gap-8 items-start">
               <div className="w-16 h-16 bg-gray-100 rounded-3xl flex flex-col items-center justify-center font-black text-gray-400 text-xs flex-shrink-0 group-hover:bg-red-500 group-hover:text-white transition">
                  <Clock size={20} />
                  {item.time}
               </div>
               <div className="flex-1">
                  <div className="text-xs font-black text-blue-600 mb-2 uppercase tracking-widest">{item.company}</div>
                  <h3 className="font-extrabold text-xl text-black leading-tight group-hover:text-red-500 transition">{item.title}</h3>
                  <div className="mt-6 flex gap-4">
                     <span className="text-[10px] bg-gray-50 px-3 py-1 rounded-full font-bold text-gray-400 uppercase tracking-widest">SEBI Regulation 30</span>
                     <button className="text-red-500 font-bold text-xs flex items-center gap-1 hover:underline">View PDF Original <ArrowRight size={14}/></button>
                  </div>
               </div>
            </div>
         ))}
      </div>

      <div className="mt-20 flex bg-black p-10 rounded-[50px] items-center gap-8">
         <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center shadow-[0_0_30px_#ef4444] animate-pulse">
            <MessageSquare className="text-white" size={32} />
         </div>
         <div>
            <h2 className="text-2xl font-black text-white italic">AI Sentiment Scanner</h2>
            <p className="text-gray-400 font-bold text-sm leading-relaxed mt-2 italic">
               Our LLaMA models are currently parsing today's filings for language patterns indicating insider sentiment changes.
            </p>
         </div>
      </div>
    </div>
  );
}
