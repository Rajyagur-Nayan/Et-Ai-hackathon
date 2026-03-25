"use client";

import { useEffect, useState } from "react";
import { Search, Clock, ChevronRight, Newspaper, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function NewsHub() {
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { api } = await import("@/lib/api");
        const res = await api.get(`/data/news/hub`);
        setArticles(res.data.articles || []);
      } catch (err) {
        console.error("News Hub Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-gray-800 border-t-red-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Split Top article
  const topArticle = articles[0] || null;
  const secondaryArticles = articles.slice(1, 5) || [];
  const feedArticles = articles.slice(5) || [];

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <Navbar userType={"investor"} />

      <main className="max-w-[1400px] mx-auto p-6 lg:p-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 border-b border-gray-800 pb-6 gap-6">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight flex items-center gap-3">
              <Newspaper className="text-red-500" size={32}/> Market News Feed
            </h1>
            <p className="text-gray-400 mt-2 font-mono text-sm">Real-time Financial Coverage • Economy • Startups</p>
          </div>
          <div className="relative">
            <input type="text" placeholder="Search news..." className="bg-[#111] border border-gray-800 text-sm rounded-full pl-10 pr-4 py-2 text-white focus:outline-none focus:border-red-500 transition w-64"/>
            <Search className="absolute left-3 top-2.5 text-gray-500" size={16}/>
          </div>
        </div>

        {/* Top Story & Secondary Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Main Story Hero */}
          {topArticle && (
            <div className="lg:col-span-8 group cursor-pointer relative overflow-hidden rounded-xl bg-gradient-to-t from-gray-900 via-black to-[#111] border border-gray-800 p-8 flex flex-col justify-end min-h-[400px]">
              <div className="absolute top-0 left-0 w-full h-1 bg-red-500"></div>
              <div className="relative z-10">
                <span className="text-xs uppercase tracking-widest font-bold bg-red-500 text-white px-3 py-1 rounded inline-block mb-4">
                  Top Story
                </span>
                <h2 className="text-4xl font-extrabold mb-4 group-hover:text-red-400 transition duration-300 leading-tight">
                  <a href={topArticle.url} target="_blank">{topArticle.title}</a>
                </h2>
                <p className="text-gray-400 text-lg mb-6 max-w-3xl line-clamp-3">
                  {topArticle.summary}
                </p>
                <div className="flex items-center gap-4 text-sm font-semibold text-gray-500">
                  <span className="flex items-center gap-1.5"><TrendingUp size={16}/> {topArticle.source?.name}</span>
                  <span className="flex items-center gap-1.5"><Clock size={16}/> {topArticle.published}</span>
                </div>
              </div>
            </div>
          )}

          {/* Secondary News Column */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <h3 className="text-xl font-bold border-l-4 border-red-500 pl-3">Trending Deals</h3>
            {secondaryArticles.map((article: any, i: number) => (
              <a href={article.url} target="_blank" key={i} className="group block bg-[#111] border border-gray-800 p-5 rounded-xl hover:border-red-500/50 transition">
                 <span className="text-[10px] uppercase tracking-wider text-red-500 font-bold mb-2 block">{article.category || "Markets"}</span>
                 <h4 className="font-bold text-gray-200 group-hover:text-white line-clamp-2 leading-relaxed mb-2">{article.title}</h4>
                 <div className="text-xs text-gray-500 flex justify-between items-center mt-3">
                   {article.source?.name} <span><ChevronRight size={14} className="group-hover:translate-x-1 transition"/></span>
                 </div>
              </a>
            ))}
          </div>

        </div>

        {/* Chronological Feed */}
        <section>
          <h3 className="text-2xl font-bold mb-6 border-l-4 border-gray-500 pl-3 pt-1">Latest Uploads</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {feedArticles.map((article: any, i: number) => (
               <a href={article.url} target="_blank" key={i} className="flex flex-col group border-b lg:border-b-0 lg:border-r border-gray-800 pb-6 lg:pb-0 lg:pr-6 last:border-0">
                  <h4 className="font-bold text-xl text-gray-200 group-hover:text-red-400 transition mb-3 line-clamp-3 leading-snug">
                    {article.title}
                  </h4>
                  <p className="text-sm text-gray-400 line-clamp-3 mb-4 flex-grow">
                    {article.summary}
                  </p>
                  <div className="flex items-center gap-3 text-[11px] font-mono text-gray-500 uppercase tracking-wide">
                     <span>{article.source?.name}</span>
                     <span>•</span>
                     <span>{article.published}</span>
                  </div>
               </a>
             ))}
          </div>
        </section>

      </main>
    </div>
  );
}
