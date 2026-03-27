"use client";

import { useEffect, useState, useCallback } from "react";
import { 
  TrendingUp, 
  TrendingDown, 
  ChevronRight, 
  ArrowRight,
  RefreshCw,
} from "lucide-react";

// --- Sub-components ---

const MarketStatus = () => {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase tracking-tight">
      <div className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse"></div>
      <span>Market Closed</span>
      <span className="text-gray-300">|</span>
      <span>{now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })} {now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' })} IST</span>
    </div>
  );
};

export default function IndicesPage() {
  const [market, setMarket] = useState<"nse" | "bse">("nse");
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const fetchIndices = useCallback(async (m: string) => {
    try {
      const host = typeof window !== 'undefined' ? window.location.hostname : 'localhost';
      const res = await fetch(`http://${host}:8000/api/indices?market=${m}`);
      if (!res.ok) throw new Error("Failed to fetch");
      const json = await res.json();
      setData(json);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Unable to load live indices. Please try again later.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchIndices(market);
    const interval = setInterval(() => fetchIndices(market), 60000);
    return () => clearInterval(interval);
  }, [market, fetchIndices]);

  useEffect(() => {
    setCurrentPage(1);
  }, [market]);

  const totalPages = Math.ceil(data.length / itemsPerPage);
  const paginatedData = data.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-blue-100 italic-none">
      <div className="max-w-5xl mx-auto px-6 py-10">
        
        {/* BREADCRUMB */}
        <div className="flex items-center gap-1.5 text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">
          <span>Home</span>
          <ChevronRight size={10} />
          <span>Markets</span>
          <ChevronRight size={10} />
          <span className="text-gray-900">All Indices</span>
        </div>

        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 border-b border-gray-100 pb-8">
          <div>
            <h1 className="text-3xl font-black tracking-tighter text-gray-900 mb-2">
              All Indices
            </h1>
            <MarketStatus />
          </div>

          <div className="flex bg-gray-50 p-1 rounded-lg border border-gray-100 shadow-sm">
            <button 
              onClick={() => setMarket("nse")}
              className={`px-6 py-2 rounded-md text-[11px] font-black uppercase tracking-widest transition-all ${market === "nse" ? "bg-white text-blue-600 shadow-sm border border-gray-100" : "text-gray-400 hover:text-gray-600"}`}
            >
              NSE
            </button>
            <button 
              onClick={() => setMarket("bse")}
              className={`px-6 py-2 rounded-md text-[11px] font-black uppercase tracking-widest transition-all ${market === "bse" ? "bg-white text-blue-600 shadow-sm border border-gray-100" : "text-gray-400 hover:text-gray-600"}`}
            >
              BSE
            </button>
          </div>
        </div>

        {/* CONTENT */}
        <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100">
                <th className="px-6 py-5 text-[10px] font-black text-gray-500 uppercase tracking-widest">Index Name</th>
                <th className="px-6 py-5 text-right text-[10px] font-black text-gray-500 uppercase tracking-widest">LTP</th>
                <th className="px-6 py-5 text-right text-[10px] font-black text-gray-500 uppercase tracking-widest">Change</th>
                <th className="px-6 py-5 text-right text-[10px] font-black text-gray-500 uppercase tracking-widest">Day Range</th>
                <th className="w-16"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                [...Array(5)].map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td colSpan={5} className="px-6 py-6"><div className="h-4 bg-gray-50 rounded-full w-full"></div></td>
                  </tr>
                ))
              ) : error ? (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center text-xs font-bold text-gray-400 uppercase tracking-widest">{error}</td>
                </tr>
              ) : paginatedData.map((index, i) => (
                <tr key={i} className="group hover:bg-blue-50/30 transition-all cursor-pointer">
                  <td className="px-6 py-6">
                    <span className="text-sm font-black text-gray-900 group-hover:text-blue-600 transition-colors uppercase tracking-tight">{index.name}</span>
                  </td>
                  <td className="px-6 py-6 text-right tabular-nums font-black text-sm">
                    {index.ltp.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="px-6 py-6 text-right">
                    <div className={`flex flex-col items-end gap-0.5 ${index.change >= 0 ? "text-green-600" : "text-red-500"}`}>
                      <div className="flex items-center gap-1 text-sm font-black tabular-nums">
                        {index.change >= 0 ? <TrendingUp size={12} strokeWidth={3} /> : <TrendingDown size={12} strokeWidth={3} />}
                        {Math.abs(index.change).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </div>
                      <span className="text-[10px] font-bold opacity-80">({index.percent >= 0 ? "+" : ""}{index.percent}%)</span>
                    </div>
                  </td>
                  <td className="px-6 py-6 text-right">
                    <div className="flex flex-col items-end gap-1">
                      <div className="text-[11px] font-black text-gray-600 tabular-nums">
                        ₹{index.low.toLocaleString('en-IN')} - ₹{index.high.toLocaleString('en-IN')}
                      </div>
                      <div className="w-32 h-1 bg-gray-100 rounded-full overflow-hidden relative border border-gray-50">
                        <div 
                          className={`absolute h-full ${index.change >= 0 ? "bg-green-500" : "bg-red-500"}`}
                          style={{ 
                            left: '0%', 
                            width: `${Math.min(100, Math.max(0, ((index.ltp - index.low) / (index.high - index.low || 1)) * 100))}%` 
                          }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-6 text-center">
                    <ArrowRight size={14} className="text-gray-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all mx-auto" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* FOOTER INFO */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-gray-100 pt-8">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => fetchIndices(market)}
              className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-gray-800 transition active:scale-95 shadow-lg shadow-gray-200"
            >
              <RefreshCw size={12} className={loading ? "animate-spin" : ""} />
              Refresh Live Data
            </button>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
              {data.length} indices tracked • Auto-refreshes every 60s
            </p>
          </div>
          
          <div className="flex gap-2">
            {[...Array(totalPages)].map((_, i) => (
              <button 
                key={i} 
                onClick={() => setCurrentPage(i + 1)}
                className={`w-8 h-8 flex items-center justify-center rounded-lg text-[10px] font-black transition ${currentPage === i + 1 ? "bg-blue-600 text-white shadow-md shadow-blue-100" : "bg-gray-50 text-gray-400 hover:bg-gray-100"}`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
