"use client";

import { useEffect, useState } from "react";
import { Star, TrendingUp, TrendingDown, Bell, Search, Trash2 } from "lucide-react";

export default function WatchlistPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { api } = await import("@/lib/api");
        const res = await api.get(`/markets/watchlist`);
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
    return <div className="p-20 text-center animate-pulse text-amber-500 font-black italic uppercase">Loading Your Favorites...</div>;
  }

  return (
    <div className="p-8 max-w-5xl">
      <div className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-4xl font-black text-black tracking-tighter uppercase flex items-center gap-3">
            <Star className="text-amber-500 fill-amber-500" /> My Watchlist
          </h1>
          <p className="text-gray-400 mt-2 font-bold tracking-wide italic">Track your high-conviction ideas</p>
        </div>
        <div className="flex gap-2">
           <div className="relative">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" placeholder="Add Symbol" className="pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-xs font-bold w-48 focus:outline-none focus:border-amber-500 transition shadow-sm" />
           </div>
        </div>
      </div>

      <div className="bg-white rounded-[40px] border border-gray-100 shadow-2xl overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 italic">
              <th className="px-8 py-5 text-[10px] font-black uppercase text-gray-400 tracking-widest">Security</th>
              <th className="px-8 py-5 text-[10px] font-black uppercase text-gray-400 tracking-widest text-right">Price</th>
              <th className="px-8 py-5 text-[10px] font-black uppercase text-gray-400 tracking-widest text-right">Change</th>
              <th className="px-8 py-5 text-[10px] font-black uppercase text-gray-400 tracking-widest text-right">Sentiment</th>
              <th className="px-8 py-5"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {data?.stocks?.map((stock: any, i: number) => (
              <tr key={i} className="hover:bg-amber-50/30 transition group cursor-pointer">
                <td className="px-8 py-6">
                  <div className="font-black text-black text-lg group-hover:text-amber-600 transition tracking-tight uppercase">{stock.ticker}</div>
                </td>
                <td className="px-8 py-6 text-right font-black text-black tabular-nums">
                  ₹{stock.price.toLocaleString()}
                </td>
                <td className={`px-8 py-6 text-right font-black ${stock.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                  {stock.change}
                </td>
                <td className="px-8 py-6 text-right">
                   <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${stock.status === 'Bullish' ? 'bg-green-50 text-green-600' : 'bg-gray-50 text-gray-400'}`}>
                    {stock.status}
                   </span>
                </td>
                <td className="px-8 py-6 text-right">
                   <button className="text-gray-300 hover:text-red-500 transition px-2 py-2 rounded-xl hover:bg-red-50">
                      <Trash2 size={16} />
                   </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-12 bg-black text-white p-12 rounded-[50px] flex items-center justify-between border-4 border-amber-400 shadow-[0_20px_50px_rgba(251,191,36,0.2)]">
         <div className="max-w-md">
            <h2 className="text-3xl font-black italic mb-4 leading-tight">AI Liquidity Alert</h2>
            <p className="text-gray-400 font-bold leading-relaxed italic">
               Large block trades detected in **RELIANCE** (1.2M shares) at 15:10. Volatility index for your watchlist has increased by 14% this hour.
            </p>
         </div>
         <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-amber-400 rounded-2xl flex items-center justify-center text-black shadow-[0_0_30px_#fbbf24] animate-pulse">
               <Bell size={32} />
            </div>
            <div className="text-[10px] font-black mt-4 uppercase tracking-[0.2em] text-amber-400">System Live</div>
         </div>
      </div>
    </div>
  );
}
