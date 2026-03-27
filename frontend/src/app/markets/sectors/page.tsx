"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import {
  TrendingUp,
  TrendingDown,
  Clock,
  RefreshCw,
  ArrowUpDown,
  Info,
  ChevronRight,
  ArrowLeft,
  TrendingDown as BearishIcon,
} from "lucide-react";
import Link from "next/link";

// --- Sub-components ---

const MarketStatusBadge = () => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-2 bg-gray-50 border border-gray-100 px-3 py-1.5 rounded-lg">
      <div className="flex items-center gap-1.5 border-r border-gray-200 pr-3">
        <span className="text-[10px] font-black text-red-600 uppercase tracking-tight">
          Closed
        </span>
        <div className="w-1.5 h-1.5 rounded-full bg-red-600"></div>
      </div>
      <span className="text-[10px] font-bold text-gray-400">
        As on{" "}
        {now.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })}{" "}
        {now.toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
        })}{" "}
        IST
      </span>
    </div>
  );
};

const AdvanceDeclineBar = ({
  advances,
  declines,
  total,
}: {
  advances: number;
  declines: number;
  total: number;
}) => {
  const advPct = total > 0 ? (advances / total) * 100 : 0;
  return (
    <div className="flex flex-col gap-1 w-full max-w-[120px]">
      <div className="flex justify-between text-[9px] font-black tracking-tighter">
        <span className="text-green-600">{advances}</span>
        <span className="text-red-600">{declines}</span>
      </div>
      <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden flex border border-gray-200">
        <div
          style={{ width: `${advPct}%` }}
          className="h-full bg-green-500 transition-all duration-500"
        ></div>
        <div className="h-full bg-red-500 flex-1 transition-all duration-500"></div>
      </div>
    </div>
  );
};

const ReturnCell = ({
  value,
  showArrow = true,
}: {
  value: number;
  showArrow?: boolean;
}) => {
  const isPositive = value >= 0;
  return (
    <div
      className={`flex items-center justify-end gap-1 font-bold tabular-nums text-[12px] ${isPositive ? "text-green-600" : "text-red-500"}`}
    >
      <span>{value}%</span>
      {showArrow &&
        (isPositive ? (
          <TrendingUp size={10} strokeWidth={3} />
        ) : (
          <TrendingDown size={10} strokeWidth={3} />
        ))}
    </div>
  );
};

export default function SectorsPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortConfig, setSortConfig] = useState<{
    key: string;
    direction: "asc" | "desc";
  } | null>(null);
  const scrollContainerRef = (useCallback as any)(null); // We'll use a direct ref

  const fetchSectors = useCallback(async () => {
    try {
      const { api } = await import("@/lib/api");
      const res = await api.get("/markets/sectors");
      setData(res.data);
    } catch (err) {
      console.error("Failed to fetch sector performance:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const scrollRight = () => {
    const el = document.getElementById("sector-table-container");
    if (el) el.scrollBy({ left: 300, behavior: "smooth" });
  };

  const scrollLeftNav = () => {
    const el = document.getElementById("sector-table-container");
    if (el) el.scrollBy({ left: -300, behavior: "smooth" });
  };

  useEffect(() => {
    fetchSectors();
    const interval = setInterval(fetchSectors, 60000);
    return () => clearInterval(interval);
  }, [fetchSectors]);

  const sortedData = useMemo(() => {
    let sortableItems = [...data];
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
  }, [data, sortConfig]);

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

  return (
    <div className="min-h-screen bg-white text-gray-900 p-8 font-sans">
      <div className="max-w-full mx-auto px-4">
        {/* BREADCRUMB / HEADER */}
        <div className="flex flex-col gap-2 mb-8 max-w-[1400px]">
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            <span>Home</span>
            <ChevronRight size={10} />
            <span>Markets</span>
            <ChevronRight size={10} />
            <span className="text-gray-900">Sectors</span>
          </div>
          <div className="flex justify-between items-end border-b border-gray-100 pb-6">
            <div>
              <h1 className="text-3xl font-black tracking-tight text-gray-900 flex items-center gap-4">
                All Sectors - Indian Stock Market Sectors
              </h1>
              <p className="text-gray-500 text-xs font-medium mt-2 max-w-3xl leading-relaxed">
                Analyse the latest trend in major sectors by tracking the change
                in market-cap of individual sectors daily, quarterly, monthly,
                half-yearly and beyond.
              </p>
            </div>
            <MarketStatusBadge />
          </div>
        </div>

        {/* TABLE WRAPPER WITH SLIDER */}
        <div className="relative group max-w-full">
          {/* Slider Buttons */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-2 pr-4 shadow-[-20px_0_30px_white]">
            <button
              onClick={scrollLeftNav}
              className="w-10 h-10 bg-[#0055ff] text-white rounded-full shadow-xl flex items-center justify-center hover:bg-blue-700 transition-all border-2 border-white scale-90 hover:scale-100"
            >
              <ArrowLeft size={20} strokeWidth={3} />
            </button>
            <button
              onClick={scrollRight}
              className="w-10 h-10 bg-[#0055ff] text-white rounded-full shadow-xl flex items-center justify-center hover:bg-blue-700 transition-all border-2 border-white scale-90 hover:scale-100"
            >
              <ChevronRight size={20} strokeWidth={3} />
            </button>
          </div>

          <div
            id="sector-table-container"
            className="bg-white border border-gray-100 rounded-xl overflow-x-auto shadow-[0_4px_24px_rgba(0,0,0,0.06)] no-scrollbar relative"
            style={{ scrollBehavior: "smooth" }}
          >
            <table className="w-full text-left border-collapse min-w-[1200px]">
              <thead className="bg-[#f8f8f8] border-b border-gray-100">
                <tr>
                  <th
                    onClick={() => handleSort("sector")}
                    className="px-4 py-4 cursor-pointer hover:bg-gray-100 transition whitespace-nowrap"
                  >
                    <span className="flex items-center gap-1 text-[10px] font-bold text-gray-500 uppercase tracking-tight">
                      Sector Name{" "}
                      <ArrowUpDown size={10} className="text-gray-300" />
                    </span>
                  </th>
                  <th
                    onClick={() => handleSort("m_cap")}
                    className="px-4 py-4 text-right cursor-pointer hover:bg-gray-100 transition whitespace-nowrap"
                  >
                    <span className="flex items-center justify-end gap-1 text-[10px] font-bold text-gray-500 uppercase tracking-tight">
                      MCap (₹ Cr.){" "}
                      <ArrowUpDown size={10} className="text-gray-300" />
                    </span>
                  </th>
                  <th
                    key="adv-dec"
                    className="px-4 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-tight"
                  >
                    Advances/Declines
                  </th>
                  {["1d", "1w", "1m", "3m", "6m", "1y", "3y", "5y"].map(
                    (period) => (
                      <th
                        key={period}
                        onClick={() => handleSort(period)}
                        className="px-4 py-4 text-right cursor-pointer hover:bg-gray-100 transition whitespace-nowrap"
                      >
                        <span className="flex items-center justify-end gap-1 text-[10px] font-bold text-gray-500 uppercase tracking-tight">
                          {period.toUpperCase()} Chg%{" "}
                          <ArrowUpDown size={10} className="text-gray-300" />
                        </span>
                      </th>
                    ),
                  )}
                  <th
                    onClick={() => handleSort("sales_cagr")}
                    className="px-4 py-4 text-right cursor-pointer hover:bg-gray-100 transition whitespace-nowrap"
                  >
                    <span className="flex items-center justify-end gap-1 text-[10px] font-bold text-gray-500 uppercase tracking-tight">
                      Sales 3Y CAGR{" "}
                      <ArrowUpDown size={10} className="text-gray-300" />
                    </span>
                  </th>
                  <th
                    onClick={() => handleSort("profit_cagr")}
                    className="px-4 py-4 text-right cursor-pointer hover:bg-gray-100 transition whitespace-nowrap"
                  >
                    <span className="flex items-center justify-end gap-1 text-[10px] font-bold text-gray-500 uppercase tracking-tight">
                      Profit 3Y CAGR{" "}
                      <ArrowUpDown size={10} className="text-gray-300" />
                    </span>
                  </th>
                  <th
                    onClick={() => handleSort("pe")}
                    className="px-4 py-4 text-right cursor-pointer hover:bg-gray-100 transition whitespace-nowrap"
                  >
                    <span className="flex items-center justify-end gap-1 text-[10px] font-bold text-gray-500 uppercase tracking-tight">
                      P/E Ratio{" "}
                      <ArrowUpDown size={10} className="text-gray-300" />
                    </span>
                  </th>
                  <th
                    onClick={() => handleSort("margin")}
                    className="px-4 py-4 text-right cursor-pointer hover:bg-gray-100 transition whitespace-nowrap"
                  >
                    <span className="flex items-center justify-end gap-1 text-[10px] font-bold text-gray-500 uppercase tracking-tight">
                      Net Profit Margin{" "}
                      <ArrowUpDown size={10} className="text-gray-300" />
                    </span>
                  </th>
                  <th
                    onClick={() => handleSort("profit_growth")}
                    className="px-4 py-4 text-right cursor-pointer hover:bg-gray-100 transition whitespace-nowrap"
                  >
                    <span className="flex items-center justify-end gap-1 text-[10px] font-bold text-gray-500 uppercase tracking-tight">
                      Profit Growth YoY{" "}
                      <ArrowUpDown size={10} className="text-gray-300" />
                    </span>
                  </th>
                  <th
                    onClick={() => handleSort("roe_5y")}
                    className="px-4 py-4 text-right cursor-pointer hover:bg-gray-100 transition whitespace-nowrap"
                  >
                    <span className="flex items-center justify-end gap-1 text-[10px] font-bold text-gray-500 uppercase tracking-tight">
                      ROE 5Y Avg{" "}
                      <ArrowUpDown size={10} className="text-gray-300" />
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {loading
                  ? [...Array(8)].map((_, i) => (
                      <tr key={i} className="animate-pulse">
                        <td colSpan={20} className="px-4 py-6">
                          <div className="h-4 bg-gray-50 rounded-full w-full"></div>
                        </td>
                      </tr>
                    ))
                  : sortedData.map((item, i) => (
                      <tr
                        key={i}
                        className="hover:bg-gray-50/50 transition border-b border-gray-50"
                      >
                        <td className="px-4 py-5">
                          <Link
                            href={`/markets/sectors/${item.sector.toLowerCase()}`}
                            className="font-black text-[12px] text-gray-900 hover:text-blue-600 transition tracking-tight"
                          >
                            {item.sector}
                          </Link>
                        </td>
                        <td className="px-4 py-5 text-right font-black text-[11px] tabular-nums text-gray-600">
                          {(item.m_cap || 0).toLocaleString()}
                        </td>
                        <td className="px-4 py-5">
                          <div className="flex justify-start">
                            <AdvanceDeclineBar
                              advances={item.advances}
                              declines={item.declines}
                              total={item.companies}
                            />
                          </div>
                        </td>
                        <td className="px-4 py-5">
                          {" "}
                          <ReturnCell value={item["1d"]} />{" "}
                        </td>
                        <td className="px-4 py-5">
                          {" "}
                          <ReturnCell value={item["1w"]} />{" "}
                        </td>
                        <td className="px-4 py-5">
                          {" "}
                          <ReturnCell value={item["1m"]} />{" "}
                        </td>
                        <td className="px-4 py-5">
                          {" "}
                          <ReturnCell value={item["3m"]} />{" "}
                        </td>
                        <td className="px-4 py-5">
                          {" "}
                          <ReturnCell value={item["6m"]} />{" "}
                        </td>
                        <td className="px-4 py-5">
                          {" "}
                          <ReturnCell value={item["1y"]} />{" "}
                        </td>
                        <td className="px-4 py-5">
                          {" "}
                          <ReturnCell value={item["3y"]} />{" "}
                        </td>
                        <td className="px-4 py-5">
                          {" "}
                          <ReturnCell value={item["5y"]} />{" "}
                        </td>
                        <td className="px-4 py-5 text-right font-bold text-[11px] tabular-nums text-gray-500">
                          {item.sales_cagr}
                        </td>
                        <td className="px-4 py-5 text-right font-bold text-[11px] tabular-nums text-gray-500">
                          {item.profit_cagr}
                        </td>
                        <td className="px-4 py-5 text-right font-bold text-[11px] tabular-nums text-gray-500">
                          {item.pe}
                        </td>
                        <td className="px-4 py-5 text-right font-bold text-[11px] tabular-nums text-gray-500">
                          {item.margin}
                        </td>
                        <td className="px-4 py-5 text-right font-bold text-[11px] tabular-nums text-gray-500">
                          {item.profit_growth}
                        </td>
                        <td className="px-4 py-5 text-right font-bold text-[11px] tabular-nums text-gray-500">
                          {item.roe_5y}
                        </td>
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
