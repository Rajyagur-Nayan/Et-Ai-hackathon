"use client";

import { useEffect, useState, useMemo } from "react";
import { TrendingUp, TrendingDown, Clock, ChevronRight, ArrowUpDown } from "lucide-react";
import { useRouter } from "next/navigation";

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
        As on {now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })} {now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })} IST
      </span>
    </div>
  );
};

const ProgressBar = ({ advances, declines, total }: { advances: number, declines: number, total: number }) => {
  const advPct = (advances / total) * 100;
  return (
    <div className="flex flex-col gap-1 w-32">
      <div className="flex justify-between text-[9px] font-black uppercase tracking-tighter">
        <span className="text-green-600">{advances}</span>
        <span className="text-red-600">{declines}</span>
      </div>
      <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden flex">
        <div style={{ width: `${advPct}%` }} className="h-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.4)]"></div>
        <div className="h-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.4)] flex-1"></div>
      </div>
    </div>
  );
};

const PerformanceCell = ({ value }: { value: string }) => {
  const isPositive = value.startsWith('+');
  return (
    <div className={`flex items-center justify-end gap-1 font-black tabular-nums ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
      <span>{value}</span>
      {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
    </div>
  );
};

const SkeletonRow = () => (
  <tr className="animate-pulse border-b border-gray-50">
    <td className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-32"></div></td>
    <td className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-20 ml-auto"></div></td>
    <td className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-16 ml-auto"></div></td>
    <td className="px-6 py-4"><div className="h-6 bg-gray-100 rounded w-32 ml-auto"></div></td>
    {[...Array(7)].map((_, i) => (
      <td key={i} className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-12 ml-auto"></div></td>
    ))}
  </tr>
);

// --- Main Component ---

export default function SectorsPage() {
  const [sectors, setSectors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const router = useRouter();

  const fetchSectors = async () => {
    try {
      const { api } = await import("@/lib/api");
      const res = await api.get(`/markets/sectors`);
      setSectors(res.data.sectors);
      setError(false);
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSectors();
    const interval = setInterval(fetchSectors, 30000); // 30s auto-refresh
    return () => clearInterval(interval);
  }, []);

  if (error) {
    return (
      <div className="p-20 text-center">
        <div className="text-red-500 font-black text-2xl mb-4 italic uppercase">Connection Interrupted</div>
        <p className="text-gray-400 font-bold mb-8 italic">Unable to synchronize with NSE/BSE sector feeds.</p>
        <button onClick={fetchSectors} className="bg-black text-white px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-gray-800 transition">Retry Sync</button>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-[1400px] mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
        <div>
          <h1 className="text-4xl font-black text-black tracking-tighter uppercase italic">All Sectors</h1>
          <p className="text-gray-400 mt-1 font-bold tracking-wide italic">Indian Stock Market Sectors Hub</p>
        </div>
        <MarketStatusBadge />
      </div>

      <div className="bg-white rounded-[40px] border border-gray-100 shadow-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-gray-50 z-10">
              <tr className="border-b border-gray-100 italic">
                <th className="px-6 py-5 text-[10px] font-black uppercase text-gray-400 tracking-widest whitespace-nowrap">
                  Sector Name <ArrowUpDown size={10} className="inline ml-1 opacity-40" />
                </th>
                <th className="px-6 py-5 text-[10px] font-black uppercase text-gray-400 tracking-widest text-right whitespace-nowrap">
                  MCap (₹ Cr.)
                </th>
                <th className="px-6 py-5 text-[10px] font-black uppercase text-gray-400 tracking-widest text-right whitespace-nowrap">
                  Companies
                </th>
                <th className="px-6 py-5 text-[10px] font-black uppercase text-gray-400 tracking-widest text-right whitespace-nowrap">
                  Advances / Declines
                </th>
                {['1D', '1W', '1M', '3M', '6M', '1Y', '3Y'].map(period => (
                  <th key={period} className="px-6 py-5 text-[10px] font-black uppercase text-gray-400 tracking-widest text-right whitespace-nowrap">
                    {period} Chg %
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                [...Array(5)].map((_, i) => <SkeletonRow key={i} />)
              ) : (
                sectors?.map((sector, i) => (
                  <tr 
                    key={i} 
                    className="hover:bg-gray-50/80 transition group cursor-pointer"
                    onClick={() => router.push(`/markets/sectors/${sector.name.toLowerCase().replace(/\s+/g, '-')}`)}
                  >
                    <td className="px-6 py-6">
                      <div className="font-extrabold text-black group-hover:text-red-600 transition flex items-center gap-2">
                        {sector.name}
                        <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition" />
                      </div>
                    </td>
                    <td className="px-6 py-6 text-right font-black text-xs tabular-nums text-gray-600">
                      {sector.m_cap.toLocaleString()}
                    </td>
                    <td className="px-6 py-6 text-right font-black text-xs tabular-nums text-gray-600">
                      {sector.companies}
                    </td>
                    <td className="px-6 py-6 text-right flex justify-end">
                      <ProgressBar advances={sector.advances} declines={sector.declines} total={sector.companies} />
                    </td>
                    <td className="px-6 py-6"><PerformanceCell value={sector.change_1d} /></td>
                    <td className="px-6 py-6"><PerformanceCell value={sector.change_1w} /></td>
                    <td className="px-6 py-6"><PerformanceCell value={sector.change_1m} /></td>
                    <td className="px-6 py-6"><PerformanceCell value={sector.change_3m} /></td>
                    <td className="px-6 py-6"><PerformanceCell value={sector.change_6m} /></td>
                    <td className="px-6 py-6"><PerformanceCell value={sector.change_1y} /></td>
                    <td className="px-6 py-6"><PerformanceCell value={sector.change_3y} /></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="mt-12 bg-black p-10 rounded-[50px] flex items-center justify-between border-4 border-white shadow-2xl">
         <div className="max-w-xl">
            <h2 className="text-white text-3xl font-black italic uppercase italic tracking-tighter">Sectoral Heatmap Alpha</h2>
            <p className="text-gray-400 font-bold mt-4 leading-relaxed italic">
               Our AI is spotting institutional rotation from **IT** into **Pharma** and **Auto** based on 3-month strength relative to NIFTY50.
            </p>
         </div>
         <button className="bg-red-600 text-white font-black px-12 py-4 rounded-2xl text-xs uppercase tracking-widest hover:bg-white hover:text-red-600 transition shadow-[0_0_30px_#ef4444]">
            Generate Research
         </button>
      </div>
    </div>
  );
}
