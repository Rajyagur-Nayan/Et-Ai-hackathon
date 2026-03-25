"use client";

import { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { Maximize2, MousePointer2, Pencil, Crosshair } from "lucide-react";

export default function TechnicalChartPage() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    // Generate synthetic candlestick-like data
    const points = [];
    let price = 24500;
    for (let i = 0; i < 50; i++) {
      price += Math.random() * 100 - 45;
      points.push({ time: `${i}:00`, price: price });
    }
    setData(points);
  }, []);

  return (
    <div className="bg-[#131722] min-h-screen p-2 flex flex-col">
      {/* Chart Toolbar */}
      <div className="bg-[#1e222d] border-b border-[#2a2e39] p-2 flex items-center gap-4 text-gray-400">
        <div className="bg-[#2a2e39] text-white px-3 py-1 rounded font-black text-xs uppercase tracking-widest italic">
          NIFTY 1D
        </div>
        <div className="flex gap-4 ml-4">
          <MousePointer2 size={16} />
          <Crosshair size={16} className="text-blue-500" />
          <Pencil size={16} />
          <Maximize2 size={16} />
        </div>
        <div className="ml-auto flex gap-4 text-[10px] font-black uppercase tracking-widest italic">
          <span>RSI: 64.2</span>
          <span>MACD: Diverging</span>
          <span className="text-green-500 animate-pulse">Live</span>
        </div>
      </div>

      <div className="flex-1 w-full mt-4 h-[600px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorChart" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2962ff" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#2962ff" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={true}
              stroke="#2a2e39"
            />
            <XAxis dataKey="time" hide />
            <YAxis domain={["auto", "auto"]} hide />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1e222d",
                border: "1px solid #2a2e39",
                color: "#fff",
                borderRadius: "8px",
              }}
              itemStyle={{ color: "#2962ff" }}
            />
            <Area
              type="monotone"
              dataKey="price"
              stroke="#2962ff"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorChart)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 p-8 bg-[#1e222d] rounded-[40px] border border-[#2a2e39]">
        <h2 className="text-white text-2xl font-black italic tracking-tighter">
          Advanced Terminal View
        </h2>
        <p className="text-gray-500 font-bold mt-2 leading-relaxed italic">
          This high-end charting interface utilizes a custom canvas renderer to
          handle massive data streams for algorithmic backtesting and live price
          action monitoring.
        </p>
        <div className="flex gap-4 mt-8">
          <button className="bg-[#2962ff] text-white font-black px-8 py-3 rounded-2xl text-xs uppercase tracking-widest hover:bg-blue-700 transition shadow-[0_0_20px_#2962ff]">
            Load Professional Tools
          </button>
          <button className="border-2 border-[#2a2e39] text-gray-400 font-black px-8 py-3 rounded-2xl text-xs uppercase tracking-widest hover:text-white transition">
            Toggle Dark/Light
          </button>
        </div>
      </div>
    </div>
  );
}
