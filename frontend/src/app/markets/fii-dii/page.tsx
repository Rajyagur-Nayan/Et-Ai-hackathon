"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, ArrowDownRight, Users, Briefcase } from "lucide-react";

export default function FIIDIIPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { api } = await import("@/lib/api");
        const res = await api.get(`/markets/fii-dii`);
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
    return <div className="p-20 text-center animate-pulse">Fetching Institutional Flows...</div>;
  }

  return (
    <div className="p-8 max-w-6xl">
      <div className="mb-10">
        <h1 className="text-4xl font-black text-black tracking-tighter uppercase flex items-center gap-3">
          <Users className="text-blue-600" /> FII & DII Activity
        </h1>
        <p className="text-gray-400 mt-2 font-bold tracking-wide italic">Institutional Money Flow Tracking</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Cash Market Activity */}
        <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-2xl">
          <h2 className="text-2xl font-black mb-6 flex items-center gap-2">
            <span className="w-2 h-6 bg-red-500 rounded"></span> Cash Market (Provisional)
          </h2>
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-black uppercase text-gray-400 border-b border-gray-100">
                <th className="pb-4">Date</th>
                <th className="pb-4 text-right">FII (Cr)</th>
                <th className="pb-4 text-right">DII (Cr)</th>
                <th className="pb-4 text-right">Net</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {data?.cash_market?.map((row: any, i: number) => {
                const net = row.fii + row.dii;
                return (
                  <tr key={i} className="text-sm font-bold">
                    <td className="py-4 text-gray-600">{row.date}</td>
                    <td className={`py-4 text-right ${row.fii >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {row.fii > 0 ? '+' : ''}{row.fii.toLocaleString()}
                    </td>
                    <td className={`py-4 text-right ${row.dii >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {row.dii > 0 ? '+' : ''}{row.dii.toLocaleString()}
                    </td>
                    <td className={`py-4 text-right ${net >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {net > 0 ? '+' : ''}{net.toLocaleString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* F&O Sentiment */}
        <div className="bg-black text-white p-8 rounded-[40px] border border-gray-800 shadow-2xl">
          <h2 className="text-2xl font-black mb-6 flex items-center gap-2 text-white">
            <span className="w-2 h-6 bg-blue-500 rounded"></span> F&O Institutional Bias
          </h2>
          <div className="space-y-6">
            {data?.fo_activity?.map((fo: any, i: number) => (
              <div key={i} className="bg-[#111] p-6 rounded-3xl border border-gray-800">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-black">{fo.index}</h3>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${fo.sentiment === 'Bullish' ? 'bg-green-900/40 text-green-400' : 'bg-red-900/40 text-red-400'}`}>
                    {fo.sentiment}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div>
                      <div className="text-[10px] text-gray-500 font-bold uppercase">FII CALLS (OI)</div>
                      <div className="text-xl font-black tabular-nums">{fo.fii_calls.toLocaleString()}</div>
                   </div>
                   <div>
                      <div className="text-[10px] text-gray-500 font-bold uppercase">FII PUTS (OI)</div>
                      <div className="text-xl font-black tabular-nums">{fo.fii_puts.toLocaleString()}</div>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gray-50 p-10 rounded-[50px] border border-gray-100 italic font-bold text-gray-400 text-sm leading-relaxed">
         The "Follow the Money" strategy suggests that persistent collective DII buying often provides a strong support floor for the Indian markets, even during global FII sell-offs. Our AI tracks these deviations in real-time.
      </div>
    </div>
  );
}
