"use client";

import { useEffect, useState } from "react";
import { ArrowUp, ArrowDown, Info, Calendar } from "lucide-react";
import DataBar from "@/components/DataBar";

interface FiiDiiRow {
  date: string;
  nifty: number;
  niftyChange: number;
  fiiCash: number;
  diiCash: number;
  fiiFuture: number;
  fiiOption: number;
}

export default function FIIDIIPage() {
  const [data, setData] = useState<FiiDiiRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sortConfig, setSortConfig] = useState<{ key: keyof FiiDiiRow; direction: 'asc' | 'desc' } | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const host = typeof window !== 'undefined' ? window.location.hostname : 'localhost';
        const res = await fetch(`http://${host}:8000/api/fii-dii`);
        if (!res.ok) throw new Error("Failed to fetch FII/DII data");
        const json = await res.json();
        setData(json);
      } catch (err: any) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const requestSort = (key: keyof FiiDiiRow) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedData = [...data].sort((a, b) => {
    if (!sortConfig) return 0;
    const { key, direction } = sortConfig;
    if (a[key] < b[key]) return direction === 'asc' ? -1 : 1;
    if (a[key] > b[key]) return direction === 'asc' ? 1 : -1;
    return 0;
  });

  // Calculate max absolute values for bars
  const maxValues = {
    fiiCash: Math.max(...data.map(d => Math.abs(d.fiiCash)), 1),
    diiCash: Math.max(...data.map(d => Math.abs(d.diiCash)), 1),
    fiiFuture: Math.max(...data.map(d => Math.abs(d.fiiFuture)), 1),
    fiiOption: Math.max(...data.map(d => Math.abs(d.fiiOption)), 1),
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-gray-500 font-medium">Loading Institutional Activity...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center text-red-500 bg-red-50 rounded-xl m-8 border border-red-100">
        <p className="font-bold">Error loading data</p>
        <p className="text-sm">{error}</p>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen p-4 md:p-8">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-gray-200">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-2">
              FII & DII Buy-Sell Activity
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Tracks daily net institutional money flow in Indian Equity and Derivatives market.
            </p>
          </div>
          <div className="mt-4 md:mt-0 flex items-center gap-4 text-[13px] text-gray-600">
            <span className="flex items-center gap-1"><Calendar size={14} /> Updated: Today</span>
            <span className="flex items-center gap-1 font-semibold text-blue-600 cursor-pointer hover:underline"><Info size={14} /> Table Help</span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex gap-6 mb-4 text-[12px] uppercase font-bold tracking-wider text-gray-500">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-sm"></div> Buy / Inflow
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-sm"></div> Sell / Outflow
          </div>
        </div>

        {/* Table Container */}
        <div className="border border-gray-200 rounded-lg overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[900px]">
              <thead className="bg-[#f8f9fa] border-b border-gray-200 sticky top-0 z-10">
                <tr className="text-[11px] font-black uppercase text-gray-500">
                  <th className="px-4 py-3 cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => requestSort('date')}>Date</th>
                  <th className="px-4 py-3 cursor-pointer hover:bg-gray-100 transition-colors text-right" onClick={() => requestSort('nifty')}>Nifty Closing</th>
                  <th className="px-4 py-3 cursor-pointer hover:bg-gray-100 transition-colors text-right" onClick={() => requestSort('fiiCash')}>FII Cash (Cr)</th>
                  <th className="px-4 py-3 cursor-pointer hover:bg-gray-100 transition-colors text-right" onClick={() => requestSort('diiCash')}>DII Cash (Cr)</th>
                  <th className="px-4 py-3 cursor-pointer hover:bg-gray-100 transition-colors text-right" onClick={() => requestSort('fiiFuture')}>FII Index Future (Cr)</th>
                  <th className="px-4 py-3 cursor-pointer hover:bg-gray-100 transition-colors text-right" onClick={() => requestSort('fiiOption')}>FII Index Option (Cr)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {sortedData.map((row, idx) => (
                  <tr key={idx} className="hover:bg-blue-50/30 transition-colors group">
                    <td className="px-4 py-4 text-sm font-semibold text-gray-700 whitespace-nowrap">
                      {row.date}
                    </td>
                    
                    <td className="px-4 py-4 text-right whitespace-nowrap">
                      <div className="text-sm font-bold text-gray-900">{row.nifty.toLocaleString()}</div>
                      <div className={`flex items-center justify-end text-[11px] font-bold ${row.niftyChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {row.niftyChange >= 0 ? <ArrowUp size={10} /> : <ArrowDown size={10} />}
                        {Math.abs(row.niftyChange)}%
                      </div>
                    </td>

                    <td className="px-4 py-4 text-right min-w-[140px]">
                      <div className={`text-sm font-bold ${row.fiiCash >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {row.fiiCash > 0 ? '+' : ''}{row.fiiCash.toLocaleString()}
                      </div>
                      <div className="flex justify-end mt-1">
                        <DataBar value={row.fiiCash} maxAbsValue={maxValues.fiiCash} />
                      </div>
                    </td>

                    <td className="px-4 py-4 text-right min-w-[140px]">
                      <div className={`text-sm font-bold ${row.diiCash >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {row.diiCash > 0 ? '+' : ''}{row.diiCash.toLocaleString()}
                      </div>
                      <div className="flex justify-end mt-1">
                        <DataBar value={row.diiCash} maxAbsValue={maxValues.diiCash} />
                      </div>
                    </td>

                    <td className="px-4 py-4 text-right min-w-[150px]">
                      <div className={`text-sm font-bold ${row.fiiFuture >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {row.fiiFuture > 0 ? '+' : ''}{row.fiiFuture.toLocaleString()}
                      </div>
                      <div className="flex justify-end mt-1">
                        <DataBar value={row.fiiFuture} maxAbsValue={maxValues.fiiFuture} />
                      </div>
                    </td>

                    <td className="px-4 py-4 text-right min-w-[150px]">
                      <div className={`text-sm font-bold ${row.fiiOption >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {row.fiiOption > 0 ? '+' : ''}{row.fiiOption.toLocaleString()}
                      </div>
                      <div className="flex justify-end mt-1">
                        <DataBar value={row.fiiOption} maxAbsValue={maxValues.fiiOption} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#f0f4f8] p-5 rounded-lg border-l-4 border-blue-500">
            <h4 className="font-bold text-blue-800 text-sm mb-2 flex items-center gap-2">
              <Info size={16} /> Understanding FII & DII activity
            </h4>
            <p className="text-xs text-gray-600 leading-relaxed font-medium">
              Foreign Institutional Investors (FII) and Domestic Institutional Investors (DII) are the "Big Boys" of the market. 
              Cumulative buying by these institutions often signals strong market sentiment, while aggressive selling can precede a correction. 
              Usually, DIIs provide support when FIIs sell aggressively.
            </p>
          </div>
          <div className="bg-[#fff9e6] p-5 rounded-lg border-l-4 border-yellow-500">
            <h4 className="font-bold text-yellow-800 text-sm mb-2 flex items-center gap-2">
              <Info size={16} /> Market Sentiment Tip
            </h4>
            <p className="text-xs text-gray-600 leading-relaxed font-medium">
              If Nifty is falling but DII cash buying is significantly higher than FII selling, it often indicates a potential bottom-fishing 
              opportunity or a strong support zone being built by domestic giants.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
