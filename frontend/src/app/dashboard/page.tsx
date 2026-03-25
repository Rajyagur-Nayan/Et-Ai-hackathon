"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  Newspaper,
  Target,
  ArrowRight,
  Briefcase,
  BookOpen,
  PieChart,
  Activity,
  Award,
  Zap
} from "lucide-react";
import {
  AreaChart,
  Area,
  Tooltip,
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Pie,
  Cell
} from "recharts";
import ChatWidget from "@/components/ChatWidget";
import Navbar from "@/components/Navbar";
import MarketTicker from "@/components/MarketTicker";

export default function Dashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { api } = await import("@/lib/api");

        if (!localStorage.getItem("token")) {
          window.location.href = "/login";
          return;
        }

        const sessionId = localStorage.getItem("chat_session_id") || "";
        const summaryRes = await api.get(`/dashboard/summary?session_id=${sessionId}`);
        
        if (summaryRes.data.profile_completeness < 100) {
          window.location.href = "/onboarding";
          return;
        }

        setData(summaryRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center">
        <div className="w-12 h-12 border-2 border-[#333] border-t-white rounded-full animate-spin mb-4"></div>
        <div className="text-gray-400 font-medium tracking-wide text-sm">INITIALIZING AI CONCIERGE...</div>
      </div>
    );
  }

  // Animation variants
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", bounce: 0, duration: 0.6 } }
  };

  const userType = data?.user_interests?.[1] || "Investor";

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-[#00ff9c] selection:text-black pb-32">
      <Navbar userType={userType} />
      <MarketTicker />
      
      <main className="max-w-[1600px] mx-auto px-4 lg:px-6 py-8">
        <motion.div variants={containerVars} initial="hidden" animate="show" className="space-y-8">
          
          {/* Header */}
          <motion.div variants={itemVars} className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#222] pb-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">
                Good evening, <span className="capitalize">{userType}</span>.
              </h1>
              <p className="text-gray-400 font-medium flex items-center gap-2">
                <Activity size={16} className="text-[#00ff9c]" /> Markets are currently Open. Here is your AI briefing.
              </p>
            </div>
            {data?.user_interests && (
              <div className="flex flex-wrap gap-2">
                {data.user_interests.map((topic: string, idx: number) => (
                  <span key={idx} className="bg-[#111] border border-[#333] text-gray-300 text-[10px] px-3 py-1.5 uppercase tracking-widest font-bold">
                    {topic}
                  </span>
                ))}
              </div>
            )}
          </motion.div>

          {/* AI Intelligence Banner */}
          <motion.div variants={itemVars} className="bg-gradient-to-r from-[#111] to-[#0a0a0a] border border-[#222] border-l-4 border-l-[#00ff9c] p-6 lg:p-8 relative overflow-hidden group">
            <h2 className="text-xs font-bold text-[#00ff9c] uppercase tracking-widest mb-3 flex items-center gap-2">
              <Target size={14} /> Market Intelligence • Personalized Summary
            </h2>
            <div className="text-base lg:text-lg text-gray-200 leading-relaxed font-medium max-w-5xl">
              {data?.insight || "System initializing core recommendations based on your profile inputs..."}
            </div>
          </motion.div>

          {/* Core Grid System */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Column (Main Content) */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Portfolio & Wealth Split */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Portfolio Snapshot */}
                <motion.div variants={itemVars} className="bg-[#0a0a0a] border border-[#222] p-6 hover:border-[#333] transition-colors relative overflow-hidden">
                  <div className="flex justify-between items-start mb-6 z-10 relative">
                    <h3 className="font-bold text-lg tracking-tight flex items-center gap-2">
                      <Briefcase size={18} className="text-sky-400" /> Portfolio Snapshot
                    </h3>
                  </div>
                  {data?.portfolio && (
                    <div className="space-y-6 z-10 relative">
                      <div>
                        <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">Total Value</p>
                        <h4 className="text-4xl font-mono font-medium tracking-tight">₹{data.portfolio.totalValue.toLocaleString()}</h4>
                        <p className={`text-sm font-semibold flex items-center gap-1 mt-2 ${data.portfolio.isGain ? "text-[#00ff9c]" : "text-[#ff4d4f]"}`}>
                          {data.portfolio.isGain ? <TrendingUp size={16} /> : <TrendingDown size={16} />} 
                          +₹{data.portfolio.dailyGain.toLocaleString()} (Today)
                        </p>
                      </div>
                      <div className="h-40 -ml-4">
                        <ResponsiveContainer width="100%" height="100%">
                          <RechartsPieChart>
                            <Pie
                              data={data.portfolio.allocation}
                              cx="50%"
                              cy="50%"
                              innerRadius={40}
                              outerRadius={65}
                              paddingAngle={2}
                              dataKey="value"
                              stroke="none"
                            >
                              {data.portfolio.allocation.map((entry: any, index: number) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip 
                              contentStyle={{ backgroundColor: '#000', border: '1px solid #333' }}
                              itemStyle={{ color: '#fff', fontSize: '12px' }}
                            />
                          </RechartsPieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {data.portfolio.allocation.map((a: any, i: number) => (
                           <div key={i} className="flex items-center gap-2 text-xs text-gray-400">
                             <div className="w-2 h-2 rounded-full" style={{ backgroundColor: a.color }}></div>
                             {a.name} ({a.value}%)
                           </div>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/5 rounded-full blur-3xl -mr-10 -mt-10"></div>
                </motion.div>

                {/* Wealth Recommendations */}
                <motion.div variants={itemVars} className="bg-[#0a0a0a] border border-[#222] p-6 hover:border-[#333] transition-colors flex flex-col">
                  <h3 className="font-bold text-lg tracking-tight flex items-center gap-2 mb-6">
                    <Zap size={18} className="text-yellow-400" /> AI Wealth Recommendations
                  </h3>
                  <div className="space-y-4 flex-1">
                    {data?.wealth_recommendations?.map((rec: any, i: number) => (
                      <div key={i} className="group p-4 bg-[#111] border border-[#222] hover:border-[#444] transition-all cursor-pointer">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">{rec.category}</span>
                          <span className="text-xs font-semibold text-[#00ff9c] bg-[#00ff9c]/10 px-2 py-0.5 rounded">{rec.cagr}</span>
                        </div>
                        <h4 className="text-white font-medium group-hover:text-yellow-400 transition-colors">{rec.title}</h4>
                      </div>
                    ))}
                  </div>
                  <button className="mt-4 w-full py-3 border border-[#333] text-sm font-semibold hover:bg-white hover:text-black transition-colors uppercase tracking-wider">
                    View Full Plan
                  </button>
                </motion.div>

              </div>

              {/* IPO Hub */}
              <motion.div variants={itemVars} className="bg-[#0a0a0a] border border-[#222] p-6">
                 <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-lg tracking-tight flex items-center gap-2">
                      <Target size={18} className="text-purple-400" /> IPO Hub
                    </h3>
                    <button className="text-xs text-gray-400 hover:text-white uppercase tracking-widest font-bold flex items-center gap-1 transition-colors">
                      All IPOs <ArrowRight size={14} />
                    </button>
                 </div>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {data?.ipo_hub?.upcoming.map((ipo: any, i: number) => (
                      <div key={i} className="p-4 border border-[#222] hover:bg-[#111] transition-colors cursor-pointer flex justify-between items-center">
                        <div>
                          <h4 className="font-bold">{ipo.name}</h4>
                          <p className="text-xs text-gray-500 mt-1">{ipo.type}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-mono text-sm">{ipo.price}</p>
                          <p className="text-xs text-sky-400 font-semibold mt-1">Closes: {ipo.date}</p>
                        </div>
                      </div>
                    ))}
                 </div>
              </motion.div>

            </div>

            {/* Right Column (Sidebar) */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Learning / Masterclass */}
              <motion.div variants={itemVars} className="bg-[#0a0a0a] border border-[#222] p-6">
                <h3 className="font-bold text-lg tracking-tight flex items-center gap-2 mb-6">
                   <BookOpen size={18} className="text-pink-400" /> Masterclass
                </h3>
                <div className="space-y-4">
                  {data?.masterclass?.map((course: any, i: number) => (
                    <div key={i} className="group cursor-pointer">
                      <div className="h-32 w-full bg-[#111] border border-[#222] group-hover:border-[#444] transition-colors relative overflow-hidden flex items-center justify-center">
                        <Award size={32} className="text-[#333] group-hover:text-pink-500 transition-colors" />
                        <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 text-[10px] font-bold text-white uppercase tracking-widest border border-[#333]">
                          {course.duration}
                        </div>
                      </div>
                      <div className="mt-3">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] text-pink-400 font-bold uppercase tracking-wider">{course.level}</span>
                        </div>
                        <h4 className="font-semibold text-sm text-gray-200 group-hover:text-white transition-colors leading-snug">{course.title}</h4>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Categorized Trending News */}
              <motion.div variants={itemVars} className="bg-[#0a0a0a] border border-[#222] p-6">
                <div className="flex items-center justify-between mb-6">
                   <h3 className="font-bold text-lg tracking-tight flex items-center gap-2">
                     <Newspaper size={18} className="text-white" /> Trending News
                   </h3>
                </div>
                
                {data?.categorized_news && Object.entries(data.categorized_news).map(([category, articles]: [string, any], catIdx: number) => {
                  if (!articles || articles.length === 0) return null;
                  return (
                    <div key={catIdx} className="mb-6 last:mb-0">
                      <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3 border-b border-[#222] pb-2">{category}</h4>
                      <div className="space-y-4">
                        {articles.map((news: any, i: number) => (
                          <a
                            href={news.url}
                            target="_blank"
                            rel="noreferrer"
                            key={i}
                            className="block group"
                          >
                            <h5 className="text-sm font-medium text-gray-300 group-hover:text-sky-400 transition-colors leading-snug">
                              {news.title}
                            </h5>
                            <p className="text-[10px] text-gray-600 mt-1 uppercase font-bold tracking-wider">
                              {news.source?.name || "Breaking"}
                            </p>
                          </a>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </motion.div>

            </div>

          </div>

        </motion.div>
      </main>

      <ChatWidget />
    </div>
  );
}
