"use client";

import { useEffect, useState, useMemo } from "react";
import { TrendingUp, TrendingDown, Clock, Activity, ChevronRight, ArrowUpDown } from "lucide-react";
import { useRouter } from "next/navigation";
import { LineChart, Line, ResponsiveContainer, YAxis } from "recharts";

// --- Sub-components ---

const MarketStatusBadge = () => {
  const [now, setNow] = useState(new Date());
  
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const isMarketOpen = useMemo(() => {
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const time = hours * 60 + minutes;
    // Mock NSE hours: 9:15 AM (555) to 3:30 PM (930)
    return time >= 555 && time <= 930 && now.getDay() !== 0 && now.getDay() !== 6;
  }, [now]);

  return (
    <div className="flex items-center gap-3 bg-gray-50 px-4 py-2 rounded-2xl border border-gray-100">
      <div className={`w-2 h-2 rounded-full animate-pulse ${isMarketOpen ? 'bg-green-500 shadow-[0_0_8px_#22c55e]' : 'bg-red-500 shadow-[0_0_8px_#ef4444]'}`}></div>
      <span className={`text-[10px] font-black uppercase tracking-widest ${isMarketOpen ? 'text-green-600' : 'text-red-600'}`}>
        Market {isMarketOpen ? 'Open' : 'Closed'}
      </span>
      <span className="text-[10px] font-bold text-gray-400 border-l border-gray-200 pl-3">
        As on {now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })} {now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false })} IST
      </span>
    </div>
  );
};

const ExchangeToggle = ({ active, onChange }: { active: 'NSE' | 'BSE', onChange: (val: 'NSE' | 'BSE') => void }) => (
  <div className="flex bg-gray-100 p-1 rounded-2xl">
    <button 
      onClick={() => onChange('NSE')}
      className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition shadow-sm ${active === 'NSE' ? 'bg-black text-white' : 'text-gray-400 hover:text-black'}`}
    >
      NSE
    </button>
    <button 
      onClick={() => onChange('BSE')}
      className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition shadow-sm ${active === 'BSE' ? 'bg-black text-white' : 'text-gray-400 hover:text-black'}`}
    >
      BSE
    </button>
  </div>
);

const ProgressBar = ({ advances, declines }: { advances: number, declines: number }) => {
  const total = advances + declines;
  const advPct = (advances / total) * 100;
  return (
    <div className="flex flex-col gap-1 w-24">
      <div className="flex justify-between text-[9px] font-black uppercase tracking-tighter">
        <span className="text-green-600">{advances}</span>
        <span className="text-red-600">{declines}</span>
      </div>
      <div className="h-1 w-full bg-gray-100 rounded-full overflow-hidden flex">
        <div style={{ width: `${advPct}%` }} className="h-full bg-green-500"></div>
        <div className="h-full bg-red-500 flex-1"></div>
      </div>
    </div>
  );
};

const SparklineChart = ({ data, up }: { data: number[], up: boolean }) => {
  const chartData = data.map((val, i) => ({ value: val }));
  return (
    <div className="w-24 h-10">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <YAxis domain={['auto', 'auto']} hide />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke={up ? '#22c55e' : '#ef4444'} 
            strokeWidth={2} 
            dot={false} 
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

const SkeletonRow = () => (
  <tr className="animate-pulse border-b border-gray-50">
    {[...Array(11)].map((_, i) => (
      <td key={i} className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-full"></div></td>
    ))}
  </tr>
);

// --- Main Component ---

export default function IndicesPage() {
  const [indices, setIndices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [exchange, setExchange] = useState<'NSE' | 'BSE'>('NSE');
  const router = useRouter();

  const fetchIndices = async () => {
    try {
      const { api } = await import("@/lib/api");
      const res = await api.get(`/markets/indices`);
      setIndices(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIndices();
    const interval = setInterval(fetchIndices, 30000); // 30s auto-refresh
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-8 max-w-[1500px] mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
        <div className="flex-1">
          <h1 className="text-4xl font-black text-black tracking-tighter uppercase italic">All Indices {exchange}</h1>
          <p className="text-gray-400 mt-2 font-bold tracking-wide italic max-w-2xl">
            Explore live updates of Indian indices such as Nifty 50 and Sensex. Track market movements, valuations, and intraday trends at a glance.
          </p>
        </div>
        <div className="flex flex-col items-end gap-4">
           <MarketStatusBadge />
           <ExchangeToggle active={exchange} onChange={setExchange} />
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-[40px] border border-gray-100 shadow-2xl overflow-hidden mb-12">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-gray-50 z-10">
              <tr className="border-b border-gray-100 italic">
                <th className="px-6 py-5 text-[10px] font-black uppercase text-gray-400 tracking-widest whitespace-nowrap">Index Name</th>
                <th className="px-6 py-5 text-[10px] font-black uppercase text-gray-400 tracking-widest text-right whitespace-nowrap">Price</th>
                <th className="px-6 py-5 text-[10px] font-black uppercase text-gray-400 tracking-widest text-right whitespace-nowrap">1D Chg %</th>
                <th className="px-6 py-5 text-[10px] font-black uppercase text-gray-400 tracking-widest text-right whitespace-nowrap">Net Change</th>
                <th className="px-6 py-5 text-[10px] font-black uppercase text-gray-400 tracking-widest text-right whitespace-nowrap">Advances / Declines</th>
                <th className="px-6 py-5 text-[10px] font-black uppercase text-gray-400 tracking-widest text-center whitespace-nowrap">Intraday Trend</th>
                <th className="px-6 py-5 text-[10px] font-black uppercase text-gray-400 tracking-widest text-right whitespace-nowrap">Prev Close</th>
                <th className="px-6 py-5 text-[10px] font-black uppercase text-gray-400 tracking-widest text-right whitespace-nowrap">MCap (₹ Cr.)</th>
                <th className="px-6 py-5 text-[10px] font-black uppercase text-gray-400 tracking-widest text-right whitespace-nowrap">P/E Ratio</th>
                <th className="px-6 py-5 text-[10px] font-black uppercase text-gray-400 tracking-widest text-right whitespace-nowrap">P/B Ratio</th>
                <th className="px-6 py-5 text-[10px] font-black uppercase text-gray-400 tracking-widest text-right whitespace-nowrap">Div Yield</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                [...Array(4)].map((_, i) => <SkeletonRow key={i} />)
              ) : (
                indices?.map((idx, i) => {
                  const isUp = idx.change_1d >= 0;
                  return (
                    <tr 
                      key={i} 
                      className="hover:bg-gray-50/80 transition group cursor-pointer"
                      onClick={() => router.push(`/markets/indices/${idx.index.toLowerCase().replace(/\s+/g, '-')}`)}
                    >
                      <td className="px-6 py-6 font-extrabold text-black group-hover:text-red-600 transition truncate">{idx.index}</td>
                      <td className="px-6 py-6 text-right font-black tabular-nums">{idx.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                      <td className={`px-6 py-6 text-right font-black ${isUp ? 'text-green-600' : 'text-red-600'}`}>
                        <div className="flex items-center justify-end gap-1">
                          {isUp ? '+' : ''}{idx.change_1d}% {isUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                        </div>
                      </td>
                      <td className={`px-6 py-6 text-right font-black tabular-nums ${isUp ? 'text-green-600' : 'text-red-600'}`}>
                        {idx.net_change > 0 ? '+' : ''}{idx.net_change}
                      </td>
                      <td className="px-6 py-6 text-right">
                        <div className="flex flex-col items-end gap-1">
                          <span className="text-[10px] font-black text-gray-400">{idx.advances} / {(idx.advances + idx.declines)}</span>
                          <ProgressBar advances={idx.advances} declines={idx.declines} />
                        </div>
                      </td>
                      <td className="px-6 py-6">
                        <div className="flex justify-center">
                          <SparklineChart data={idx.intraday} up={isUp} />
                        </div>
                      </td>
                      <td className="px-6 py-6 text-right font-bold text-gray-400 tabular-nums">{idx.prev_close.toLocaleString()}</td>
                      <td className="px-6 py-6 text-right font-bold text-gray-400 tabular-nums">{(idx.market_cap / 100).toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                      <td className="px-6 py-6 text-right font-bold text-gray-400 tabular-nums">{idx.pe_ratio}</td>
                      <td className="px-6 py-6 text-right font-bold text-gray-400 tabular-nums">{idx.pb_ratio}</td>
                      <td className="px-6 py-6 text-right font-bold text-gray-400 tabular-nums">1.2%</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer Insight */}
      <div className="bg-black text-white p-12 rounded-[50px] relative overflow-hidden border-4 border-white shadow-2xl">
         <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="max-w-2xl">
               <div className="flex items-center gap-3 mb-6">
                  <Activity size={32} className="text-red-500" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Institutional Sentiment</span>
               </div>
               <h2 className="text-4xl font-black italic mb-6 leading-tight uppercase italic tracking-tighter">Indices are currently testing critical 50-DMA support levels.</h2>
               <p className="text-gray-400 font-bold leading-relaxed italic opacity-80">
                  Global volatility index (VIX) has spiked 4% in the last 2 hours. Our AI recommends hedging long positions with index puts as per the current delta-neutral strategy.
               </p>
            </div>
            <button className="bg-red-600 text-white font-black px-12 py-5 rounded-2xl text-xs uppercase tracking-widest hover:bg-white hover:text-red-600 transition shadow-[0_0_30px_#ef4444] whitespace-nowrap">
               Unlock Full Report
            </button>
         </div>
      </div>
    </div>
  );
}
