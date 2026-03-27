"use client";

import { useEffect, useState, useCallback } from "react";
import { Newspaper, Clock, Globe, ArrowRight, RefreshCw, AlertCircle } from "lucide-react";

const CATEGORIES = [
  { id: "market", name: "Market" },
  { id: "ipo", name: "IPO" },
  { id: "economy", name: "Economy" },
  { id: "finance", name: "Finance" },
];

export default function MarketNewsPage() {
  const [news, setNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [category, setCategory] = useState("market");
  const [lastRefreshed, setLastRefreshed] = useState<Date>(new Date());

  const fetchNews = useCallback(async (cat: string, showLoading = true) => {
    if (showLoading) setLoading(true);
    setError(false);
    try {
      const { api } = await import("@/lib/api");
      const res = await api.get(`/markets/news/${cat}`);
      setNews(res.data.news || []);
      setLastRefreshed(new Date());
    } catch (err) {
      console.error("Failed to fetch news:", err);
      setError(true);
    } finally {
      if (showLoading) setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNews(category);
  }, [category, fetchNews]);

  // Auto-refresh every 5 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      fetchNews(category, false);
    }, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [category, fetchNews]);

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-5xl font-black text-black tracking-tighter uppercase flex items-center gap-3">
            <Newspaper className="text-red-600 w-12 h-12" /> Market Intel
          </h1>
          <p className="text-gray-500 mt-2 font-bold tracking-wide italic flex items-center gap-2">
            <Clock size={16} /> Last updated: {lastRefreshed.toLocaleTimeString()}
          </p>
        </div>

        <div className="flex bg-gray-100 p-1 rounded-2xl">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition ${
                category === cat.id
                  ? "bg-white text-red-600 shadow-sm"
                  : "text-gray-500 hover:text-black"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="py-20 flex flex-col items-center gap-4">
          <RefreshCw className="w-12 h-12 text-red-500 animate-spin" />
          <p className="text-sm font-black uppercase italic tracking-widest text-gray-400">Syncing Intelligence...</p>
        </div>
      ) : error ? (
        <div className="py-20 flex flex-col items-center gap-4 text-red-500">
          <AlertCircle size={48} />
          <p className="font-black uppercase italic tracking-widest">Failed to fetch news. Please try again.</p>
          <button 
            onClick={() => fetchNews(category)}
            className="mt-4 bg-black text-white px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-red-600 transition"
          >
            Retry Fetch
          </button>
        </div>
      ) : (
        <div className="space-y-12">
          {news.length > 0 ? (
            news.map((item: any, i: number) => (
              <a 
                key={i} 
                href={item.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex flex-col md:flex-row gap-8 items-start border-b border-gray-100 pb-12 last:border-0"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-4">
                    <span className="text-red-600 bg-red-50 px-2 py-1 rounded italic">{item.source}</span>
                    <span className="flex items-center gap-1"><Clock size={12} /> {item.published}</span>
                  </div>
                  <h2 className="text-3xl font-black text-black leading-tight group-hover:text-red-600 transition mb-4 italic uppercase tracking-tighter">
                    {item.title}
                  </h2>
                  <p className="text-gray-500 font-bold text-base leading-relaxed italic opacity-80 line-clamp-3 mb-6">
                    {item.summary}
                  </p>
                  <div className="flex items-center gap-2 text-xs font-black text-red-600 uppercase tracking-widest group-hover:gap-4 transition-all">
                    Read Intelligence Report <ArrowRight size={16}/>
                  </div>
                </div>
                <div className="w-full md:w-64 h-44 bg-gray-100 rounded-[40px] overflow-hidden shadow-2xl group-hover:scale-105 transition flex-shrink-0 border-4 border-white">
                  <img 
                    src={`https://images.unsplash.com/photo-${1611974789855 + i}-9c2a0a7236a3?q=80&w=400&auto=format&fit=crop`} 
                    className="w-full h-full object-cover group-hover:opacity-80 transition" 
                    alt="News insight"
                  />
                </div>
              </a>
            ))
          ) : (
            <div className="py-20 text-center">
              <p className="text-gray-400 font-black uppercase italic tracking-widest">No intelligence gathered for this sector yet.</p>
            </div>
          )}
        </div>
      )}

      <div className="mt-20 p-12 bg-black text-white rounded-[60px] relative overflow-hidden border-4 border-red-600 group">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600 rounded-full blur-[120px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
          <Globe size={120} className="text-white opacity-20 animate-spin-slow" />
          <div className="text-center md:text-left flex-1">
            <h2 className="text-5xl font-black italic mb-4 leading-tight uppercase tracking-tighter">Stay Global, Trade Local.</h2>
            <p className="text-gray-400 font-bold italic leading-relaxed text-xl max-w-2xl">
              Subscribe to the intel stream used by 12M+ traders to maintain an information edge.
            </p>
            <div className="mt-10 flex flex-wrap gap-4 justify-center md:justify-start">
              <button className="bg-red-600 text-white font-black px-12 py-5 rounded-2xl text-sm uppercase tracking-widest hover:bg-white hover:text-red-600 transition shadow-[0_0_40px_rgba(220,38,38,0.5)]">
                Access Intel Stream
              </button>
              <button className="border-2 border-white/20 hover:border-white text-white font-black px-10 py-5 rounded-2xl text-sm uppercase tracking-widest transition">
                View Global Indices
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
