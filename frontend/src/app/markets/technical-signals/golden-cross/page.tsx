"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import {
  ChevronDown,
  Search,
  Filter,
  ArrowUpDown,
  TrendingUp,
  TrendingDown,
  Info,
  ChevronRight,
  RefreshCw,
  Clock,
} from "lucide-react";

const SIDEBAR_ITEMS = [
  {
    group: "Moving Averages",
    items: [
      { name: "Golden Cross", active: true },
      { name: "Death Cross", active: false },
      { name: "SMA Crossovers", active: false },
      { name: "EMA Crossovers", active: false },
    ],
  },
  {
    group: "Price Indicators",
    items: [
      { name: "RSI Oversold", active: false },
      { name: "RSI Overbought", active: false },
      { name: "MACD Crossovers", active: false },
    ],
  },
];

export default function GoldenCrossPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortConfig, setSortConfig] = useState<{
    key: string;
    direction: "asc" | "desc";
  } | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const { api } = await import("@/lib/api");
      const res = await api.get("/markets/technical/golden-cross");
      setData(res.data.stocks || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 60000);
    return () => clearInterval(interval);
  }, [fetchData]);

  const handleSort = (key: string) => {
    let direction: "asc" | "desc" = "desc";
    if (
      sortConfig &&
      sortConfig.key === key &&
      sortConfig.direction === "desc"
    ) {
      direction = "asc";
    }
    setSortConfig({ key, direction });
  };

  const sortedData = useMemo(() => {
    let sortableItems = [...data];
    if (searchTerm) {
      sortableItems = sortableItems.filter((item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === "asc" ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === "asc" ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [data, sortConfig, searchTerm]);

  return (
    <div className="flex min-h-screen bg-[#000000] text-[#e0e0e0] font-sans selection:bg-red-500/20">
      {/* LEFT SIDEBAR FILTERS */}
      <div className="w-64 border-r border-[#222] hidden lg:block p-6 shrink-0 pt-10">
        <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#555] mb-8 pb-4 border-b border-[#222]">
          Market Scanners
        </h2>
        <div className="space-y-10">
          {SIDEBAR_ITEMS.map((group, i) => (
            <div key={i}>
              <h3 className="text-white text-xs font-black uppercase tracking-widest mb-4 flex items-center justify-between">
                {group.group} <ChevronDown size={14} className="text-[#444]" />
              </h3>
              <ul className="space-y-1">
                {group.items.map((item, j) => (
                  <li key={j}>
                    <button
                      className={`w-full text-left px-3 py-2.5 rounded-lg text-[11px] font-bold transition flex items-center justify-between group ${
                        item.active
                          ? "bg-[#1a1a1a] text-red-500"
                          : "text-[#777] hover:text-[#fff] hover:bg-[#111]"
                      }`}
                    >
                      {item.name}
                      <ChevronRight
                        size={10}
                        className={`${item.active ? "opacity-100" : "opacity-0 group-hover:opacity-40"}`}
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 min-w-0 max-w-7xl mx-auto xl:px-8">
        {/* TOP HEADER */}
        <div className="p-8 border-b border-[#222]">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div>
              <div className="text-[10px] font-black text-red-600 uppercase tracking-[0.4em] mb-3">
                Live Signals
              </div>
              <h1 className="text-4xl font-black tracking-tighter text-white uppercase italic leading-none">
                Golden Cross{" "}
                <span className="text-[#333] tracking-normal not-italic ml-2">
                  (SMA 50/200)
                </span>
              </h1>
              <p className="text-[#666] mt-4 font-bold text-xs max-w-2xl leading-relaxed">
                Scanning for assets where the 50-day Simple Moving Average
                crosses above the 200-day Simple Moving Average. This indicator
                marks a long-term shift in market sentiment.
              </p>
            </div>
          </div>

          {/* TOP FILTER BAR (ET STYLE) */}
          <div className="mt-12 flex flex-wrap items-center gap-4 bg-[#0a0a0a] border border-[#222] p-3 rounded-2xl shadow-xl">
            <div className="flex items-center gap-3 px-4 border-r border-[#222]">
              <span className="text-[10px] font-black text-[#555] uppercase">
                Select Type
              </span>
              <select className="bg-transparent text-xs font-black uppercase text-white outline-none cursor-pointer">
                <option>SMA 50</option>
                <option>SMA 20</option>
              </select>
            </div>
            <div className="flex items-center gap-3 px-4 border-r border-[#222]">
              <span className="text-[10px] font-black text-[#555] uppercase">
                Position
              </span>
              <select className="bg-transparent text-xs font-black uppercase text-white outline-none cursor-pointer">
                <option>Above</option>
                <option>Below</option>
              </select>
            </div>
            <div className="flex items-center gap-3 px-4 border-r border-[#222]">
              <span className="text-[10px] font-black text-[#555] uppercase">
                Target
              </span>
              <select className="bg-transparent text-xs font-black uppercase text-white outline-none cursor-pointer">
                <option>SMA 200</option>
                <option>SMA 100</option>
              </select>
            </div>
            <button className="bg-red-600 text-white px-8 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-black transition ml-auto">
              Scan Market
            </button>
          </div>
        </div>

        {/* DATA TABLE */}
        <div className="p-8">
          <div className="flex justify-between items-center mb-6">
            <div className="relative group">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#555] group-focus-within:text-red-500 transition"
                size={14}
              />
              <input
                type="text"
                placeholder="Seach Symbol..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-[#0a0a0a] border border-[#222] pl-10 pr-6 py-2.5 rounded-xl text-[11px] font-bold outline-none focus:border-red-600/50 w-64 transition-all"
              />
            </div>
            <div className="flex items-center gap-4 text-[#555] text-[10px] font-black uppercase">
              <Clock size={12} /> Sync: every 60s
              <button
                onClick={fetchData}
                className="hover:text-white transition"
              >
                <RefreshCw size={12} />
              </button>
            </div>
          </div>

          <div className="bg-[#0a0a0a] border border-[#222] rounded-[32px] overflow-hidden shadow-2xl relative">
            {loading && (
              <div className="absolute inset-0 bg-[#000]/60 backdrop-blur-sm z-10 flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-10 h-10 border-4 border-red-600/20 border-t-red-600 rounded-full animate-spin"></div>
                  <span className="text-[9px] font-black uppercase tracking-widest text-[#555]">
                    Syncing Assets...
                  </span>
                </div>
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[1000px]">
                <thead>
                  <tr className="bg-[#111] border-b border-[#222]">
                    <th
                      onClick={() => handleSort("name")}
                      className="px-6 py-6 cursor-pointer hover:bg-[#1a1a1a] transition"
                    >
                      <span className="flex items-center gap-2 text-[10px] font-black text-[#666] uppercase tracking-widest">
                        Company Name <ArrowUpDown size={10} />
                      </span>
                    </th>
                    <th
                      onClick={() => handleSort("price")}
                      className="px-6 py-6 cursor-pointer hover:bg-[#1a1a1a] transition"
                    >
                      <span className="flex items-center gap-2 text-[10px] font-black text-[#666] uppercase tracking-widest">
                        LTP (₹) <ArrowUpDown size={10} />
                      </span>
                    </th>
                    <th
                      onClick={() => handleSort("change")}
                      className="px-6 py-6 cursor-pointer hover:bg-[#1a1a1a] transition"
                    >
                      <span className="flex items-center gap-2 text-[10px] font-black text-[#666] uppercase tracking-widest">
                        Change % <ArrowUpDown size={10} />
                      </span>
                    </th>
                    <th className="px-6 py-6 text-[10px] font-black text-[#666] uppercase tracking-widest">
                      SMA 50
                    </th>
                    <th className="px-6 py-6 text-[10px] font-black text-[#666] uppercase tracking-widest">
                      SMA 200
                    </th>
                    <th
                      onClick={() => handleSort("diff")}
                      className="px-6 py-6 cursor-pointer hover:bg-[#1a1a1a] transition"
                    >
                      <span className="flex items-center gap-2 text-[10px] font-black text-[#666] uppercase tracking-widest">
                        SMA Diff % <ArrowUpDown size={10} />
                      </span>
                    </th>
                    <th className="px-6 py-6 text-[10px] font-black text-[#666] uppercase tracking-widest">
                      Volume
                    </th>
                    <th className="px-6 py-6 text-[10px] font-black text-[#666] uppercase tracking-widest">
                      Market Cap (Cr)
                    </th>
                    <th className="px-6 py-6 text-[10px] font-black text-[#666] uppercase tracking-widest text-center">
                      Score
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1a1a1a]">
                  {sortedData.length > 0
                    ? sortedData.map((item, i) => (
                        <tr
                          key={i}
                          className="hover:bg-[#0f0f0f] transition group"
                        >
                          <td className="px-6 py-5">
                            <div className="text-white text-xs font-black tracking-tight group-hover:text-red-500 transition">
                              {item.name}
                            </div>
                            <div className="text-[8px] font-black text-[#444] uppercase mt-1">
                              NSE: {item.name}.NS
                            </div>
                          </td>
                          <td className="px-6 py-5 text-xs font-black text-white">
                            {item.price.toLocaleString()}
                          </td>
                          <td
                            className={`px-6 py-5 text-xs font-black ${item.change >= 0 ? "text-green-500" : "text-red-500"}`}
                          >
                            <div className="flex items-center gap-1">
                              {item.change >= 0 ? (
                                <TrendingUp size={10} />
                              ) : (
                                <TrendingDown size={10} />
                              )}
                              {item.change}%
                            </div>
                          </td>
                          <td className="px-6 py-5 text-xs font-bold text-[#888]">
                            {item.sma50}
                          </td>
                          <td className="px-6 py-5 text-xs font-bold text-[#888]">
                            {item.sma200}
                          </td>
                          <td className="px-6 py-5 text-xs font-black text-white italic">
                            {item.diff}%
                          </td>
                          <td className="px-6 py-5 text-xs font-bold text-[#666]">
                            {(item.volume / 1000000).toFixed(2)}M
                          </td>
                          <td className="px-6 py-5 text-xs font-bold text-[#666]">
                            {item.marketCap.toLocaleString()}
                          </td>
                          <td className="px-6 py-5">
                            <div className="flex flex-col items-center gap-1">
                              <span className="text-[10px] font-black text-red-600">
                                {item.score}
                              </span>
                              <div className="w-12 h-1 bg-[#111] rounded-full overflow-hidden border border-[#222]">
                                <div
                                  className="h-full bg-red-600"
                                  style={{ width: `${item.score}%` }}
                                ></div>
                              </div>
                            </div>
                          </td>
                        </tr>
                      ))
                    : !loading && (
                        <tr>
                          <td
                            colSpan={9}
                            className="py-20 text-center text-[#444] font-black uppercase text-[10px] tracking-widest"
                          >
                            No Golden Cross signals detected in Nifty 50 assets
                          </td>
                        </tr>
                      )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-12 p-8 bg-[#0a0a0a] border border-[#222] rounded-[32px] flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-white">
                <Info size={24} />
              </div>
              <div>
                <h4 className="text-white font-black text-xs uppercase italic">
                  Scanner Methodology
                </h4>
                <p className="text-[#555] font-bold text-[11px] mt-1 italic">
                  Calculated using 1-year historical daily close price via
                  Pandas technical engine.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <button className="text-[10px] font-black text-white uppercase tracking-widest border border-white/10 px-6 py-2 rounded-xl hover:bg-white hover:text-black transition">
                Download CSV
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
