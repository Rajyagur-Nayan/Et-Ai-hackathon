"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { 
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid 
} from "recharts";
import { ArrowLeft, TrendingUp, TrendingDown, BookOpen, Clock } from "lucide-react";
import Link from "next/link";

export default function StockDetailPage() {
  const { symbol } = useParams();
  const [stock, setStock] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStockDetail = async () => {
      try {
        const { api } = await import("@/lib/api");
        const res = await api.get(`/markets/stocks/${symbol}`);
        setStock(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStockDetail();
  }, [symbol]);

  if (loading) {
     return <div className="p-20 text-center animate-pulse">Loading {symbol} Deep Data...</div>;
  }

  const isUp = stock?.change_percent >= 0;

  return (
    <div className="p-8 max-w-6xl">
      <Link href="/markets/stocks" className="flex items-center gap-2 text-gray-400 hover:text-black mb-8 transition font-bold text-sm">
        <ArrowLeft size={16} /> Back to Stocks
      </Link>

      <div className="flex justify-between items-start mb-10">
        <div>
          <h1 className="text-5xl font-black text-black tracking-tighter uppercase">{stock?.name}</h1>
          <div className="flex items-center gap-4 mt-2 font-bold">
             <span className="text-gray-400 text-lg">{stock?.symbol}</span>
             <span className="bg-gray-100 px-3 py-1 rounded text-xs text-gray-500">NSE INDIA</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-5xl font-black text-black tabular-nums">₹{stock?.price?.toLocaleString()}</div>
          <div className={`flex items-center justify-end gap-2 text-xl font-bold mt-1 ${isUp ? 'text-green-600' : 'text-red-600'}`}>
            {isUp ? <TrendingUp /> : <TrendingDown />}
            {stock?.change?.toFixed(2)} ({stock?.change_percent?.toFixed(2)}%)
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column - Chart */}
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-2xl h-[450px]">
            <h3 className="font-black text-lg mb-6 flex items-center gap-2">
              <span className="w-2 h-6 bg-red-500 rounded"></span>
              Price Performance (Weekly)
            </h3>
            <ResponsiveContainer width="100%" height="85%">
              <LineChart data={stock?.history}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="date" hide />
                <YAxis domain={['auto', 'auto']} hide />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                  labelStyle={{ fontWeight: 'bold' }}
                />
                <Line 
                    type="monotone" 
                    dataKey="price" 
                    stroke={isUp ? "#10b981" : "#ef4444"} 
                    strokeWidth={4} 
                    dot={{ r: 6, fill: isUp ? "#10b981" : "#ef4444" }}
                    activeDot={{ r: 10, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {[
               { label: "Market Cap", value: stock?.market_cap },
               { label: "P/E Ratio", value: stock?.pe_ratio },
               { label: "Div Yield", value: stock?.dividend_yield },
               { label: "52W High", value: "₹4,250" }
             ].map((stat, i) => (
               <div key={i} className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  <div className="text-[10px] uppercase font-black text-gray-400 tracking-widest">{stat.label}</div>
                  <div className="text-xl font-black text-black mt-1">{stat.value}</div>
               </div>
             ))}
          </div>
        </div>

        {/* Right Column - News */}
        <div className="lg:col-span-4 space-y-6">
           <h3 className="font-black text-xl tracking-tight flex items-center gap-2">
             <BookOpen className="text-red-500" />
             Latest Intelligence
           </h3>
           <div className="space-y-4">
             {stock?.news?.map((n: any, i: number) => (
               <div key={i} className="bg-white p-5 rounded-2xl border border-gray-100 hover:border-red-200 transition shadow-sm group">
                  <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 mb-2">
                    <Clock size={12} /> MAR 22, 2026
                  </div>
                  <h4 className="font-bold text-sm leading-snug group-hover:text-red-500 transition line-clamp-2">{n.title}</h4>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Sentiment: Positive</span>
                    <button className="text-blue-600 font-bold text-xs hover:underline underline-offset-4">Read Full →</button>
                  </div>
               </div>
             ))}
           </div>

           <div className="bg-black text-white p-6 rounded-3xl mt-8">
              <h4 className="font-bold text-amber-400 text-xs uppercase tracking-widest mb-2">AI ADVANTAGE</h4>
              <p className="text-sm font-semibold leading-relaxed">
                TCS shows strong support at ₹3,800. Our AI signals a "Accumulate" rating based on heavy FII inflows this morning.
              </p>
              <button className="mt-4 w-full bg-white text-black font-black py-2 rounded-xl text-xs hover:bg-amber-400 transition">
                Unlock Premium AI Insights
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}
