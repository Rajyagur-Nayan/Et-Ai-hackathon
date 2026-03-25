"use client";

import { useEffect, useState } from "react";
import { Share2, Gift, Scissors, Layers } from "lucide-react";

export default function CorporateActionsPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { api } = await import("@/lib/api");
        const res = await api.get(`/markets/corporate-actions`);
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
    return <div className="p-20 text-center animate-pulse text-gray-400 font-bold">Scanning Global Corporate Filings...</div>;
  }

  return (
    <div className="p-8 max-w-6xl">
      <div className="mb-10">
        <h1 className="text-4xl font-black text-black tracking-tighter uppercase flex items-center gap-3">
          <Share2 className="text-red-600" /> Corporate Actions
        </h1>
        <p className="text-gray-400 mt-2 font-bold tracking-wide">Dividends, Splits & Bonus Issues</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Dividends */}
        <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-2xl">
          <h2 className="text-xl font-black mb-6 flex items-center gap-2">
            <Gift className="text-green-500" size={20} /> Dividends
          </h2>
          <div className="space-y-4">
             {data?.dividends?.map((d: any, i: number) => (
                <div key={i} className="flex justify-between items-center bg-gray-50 p-4 rounded-2xl border border-gray-100">
                   <div>
                      <div className="font-extrabold text-black text-sm">{d.company}</div>
                      <div className="text-[10px] text-gray-500 font-bold uppercase mt-1">Ex-Date: {d.ex_date}</div>
                   </div>
                   <div className="text-lg font-black text-green-600 italic">{d.amount}</div>
                </div>
             ))}
          </div>
        </div>

        {/* Splits */}
        <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-2xl">
          <h2 className="text-xl font-black mb-6 flex items-center gap-2">
            <Scissors className="text-blue-500" size={20} /> Stock Splits
          </h2>
          <div className="space-y-4">
             {data?.splits?.map((s: any, i: number) => (
                <div key={i} className="flex justify-between items-center bg-gray-50 p-4 rounded-2xl border border-gray-100">
                   <div>
                      <div className="font-extrabold text-black text-sm">{s.company}</div>
                      <div className="text-[10px] text-gray-500 font-bold uppercase mt-1">Ex-Date: {s.ex_date}</div>
                   </div>
                   <div className="text-lg font-black text-blue-600 italic">{s.ratio}</div>
                </div>
             ))}
          </div>
        </div>

        {/* Bonus Issues */}
        <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-2xl">
          <h2 className="text-xl font-black mb-6 flex items-center gap-2">
            <Layers className="text-amber-500" size={20} /> Bonus Issues
          </h2>
          <div className="space-y-4">
             {data?.bonus?.map((b: any, i: number) => (
                <div key={i} className="flex justify-between items-center bg-gray-50 p-4 rounded-2xl border border-gray-100">
                   <div>
                      <div className="font-extrabold text-black text-sm">{b.company}</div>
                      <div className="text-[10px] text-gray-500 font-bold uppercase mt-1">Ex-Date: {b.ex_date}</div>
                   </div>
                   <div className="text-lg font-black text-amber-500 italic">{b.ratio}</div>
                </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
}
