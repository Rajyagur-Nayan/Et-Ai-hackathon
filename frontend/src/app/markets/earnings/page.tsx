"use client";

import { useEffect, useState } from "react";
import { TrendingUp, TrendingDown, Calendar, Award } from "lucide-react";

export default function EarningsPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { api } = await import("@/lib/api");
        const res = await api.get(`/markets/earnings`);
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
    return <div className="p-20 text-center animate-pulse text-gray-400 font-bold italic">Analyzing Corporate Performance...</div>;
  }

  return (
    <div className="p-8 max-w-6xl">
      <div className="mb-10">
        <h1 className="text-4xl font-black text-black tracking-tighter uppercase flex items-center gap-3">
          <Award className="text-amber-500" /> Earnings Hub
        </h1>
        <p className="text-gray-400 mt-2 font-bold tracking-wide">Quarterly Results & Forecasts</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recent Results */}
        <div className="lg:col-span-8 space-y-6">
           <h3 className="font-black text-xl mb-6">Latest Q3 Results</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             {data?.recent_results?.map((res: any, i: number) => (
               <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xl group hover:border-blue-200 transition">
                  <div className="flex justify-between items-center mb-4">
                     <div className="font-black text-lg group-hover:text-blue-600 transition">{res.company}</div>
                     <span className={`text-[10px] font-black px-2 py-1 rounded ${res.status === 'Beat' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                       {res.status}
                     </span>
                  </div>
                  <div className="flex justify-between items-end border-t border-gray-50 pt-4">
                     <div>
                        <div className="text-[10px] text-gray-400 font-bold uppercase">Estimated EPS</div>
                        <div className="font-bold text-black italic">₹{res.eps_est}</div>
                     </div>
                     <div className="text-right">
                        <div className="text-[10px] text-gray-400 font-bold uppercase">Actual EPS</div>
                        <div className={`text-2xl font-black ${res.status === 'Beat' ? 'text-green-600' : 'text-red-600'}`}>₹{res.eps_actual}</div>
                     </div>
                  </div>
               </div>
             ))}
           </div>
        </div>

        {/* Upcoming Calendar */}
        <div className="lg:col-span-4 bg-gray-50 p-8 rounded-[40px] border border-gray-100">
           <h3 className="font-black text-xl mb-6 flex items-center gap-2">
             <Calendar className="text-red-500" size={20} /> Earnings Calendar
           </h3>
           <div className="space-y-4">
             {data?.upcoming?.map((item: any, i: number) => (
               <div key={i} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                  <div className="text-xs font-black text-gray-400 mb-1">{item.date}</div>
                  <div className="font-bold text-black">{item.company}</div>
                  <div className="text-[10px] font-bold text-gray-500 mt-2 italic">{item.time}</div>
               </div>
             ))}
           </div>
           
           <div className="mt-10 bg-black text-white p-6 rounded-3xl">
              <h4 className="text-[10px] font-black uppercase text-red-500 tracking-widest mb-2">PRO INSIGHT</h4>
              <p className="text-xs font-bold leading-relaxed italic opacity-80">
                Institutional long-term investors usually position 2 days before results announcement. Watch the "Announcements" tab for preliminary data.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}
