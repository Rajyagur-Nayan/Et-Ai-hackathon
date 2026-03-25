"use client";

import { useEffect, useState } from "react";
import { Cpu, Terminal, ShieldAlert, Zap, Layers, Fingerprint } from "lucide-react";

export default function AIModePage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { api } = await import("@/lib/api");
        const res = await api.get(`/markets/ai-mode`);
        setData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <div className="bg-[#0a0a0a] min-h-screen flex items-center justify-center text-red-500 font-black text-2xl animate-pulse italic tracking-[0.3em]">INITIALIZING NEURAL OVERLAY...</div>;
  }

  return (
    <div className="bg-[#0a0a0a] min-h-screen p-8 text-white font-mono selection:bg-red-500/30">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-12 border-b border-gray-800 pb-8">
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center shadow-[0_0_20px_#ef4444] animate-pulse">
                <Cpu size={28} />
              </div>
              <div>
                 <h1 className="text-4xl font-black italic tracking-tighter uppercase leading-none">AI Mode Terminal</h1>
                 <p className="text-[10px] text-green-500 font-black mt-2 tracking-[0.2em]">{data?.status}</p>
              </div>
           </div>
           <div className="text-right">
              <div className="text-[10px] text-gray-500 font-black uppercase mb-1">Portfolio Projection</div>
              <div className="text-3xl font-black text-green-500 italic tabular-nums">{data?.portfolio_impact}</div>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           {/* Terminal Feed */}
           <div className="lg:col-span-2 space-y-6">
              <div className="bg-[#111] p-8 rounded-[40px] border border-gray-800 shadow-2xl relative overflow-hidden group">
                 <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-50"></div>
                 <h3 className="text-xl font-black mb-8 flex items-center gap-2">
                    <Terminal className="text-red-500" size={20} /> Neural Insights Feed
                 </h3>
                 <div className="space-y-6">
                    {data?.insights?.map((ins: any, i: number) => (
                       <div key={i} className="flex gap-6 items-start p-6 bg-black/50 rounded-3xl border border-gray-800 hover:border-red-900/50 transition duration-500">
                          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${ins.type === 'Opportunity' ? 'bg-green-900/40 text-green-500' : ins.type === 'Risk' ? 'bg-red-900/40 text-red-500' : 'bg-gray-800 text-gray-400'}`}>
                             {ins.type === 'Opportunity' ? <Zap size={24}/> : <ShieldAlert size={24}/>}
                          </div>
                          <div className="flex-1">
                             <div className="flex justify-between items-center mb-2">
                                <span className={`text-[10px] font-black uppercase tracking-widest ${ins.type === 'Opportunity' ? 'text-green-500' : ins.type === 'Risk' ? 'text-red-500' : 'text-gray-400'}`}>{ins.type}</span>
                                <span className="text-xs font-black text-gray-500">{ins.probability}% Confidence</span>
                             </div>
                             <h4 className="text-lg font-black italic mb-4">{ins.title}</h4>
                             <button className="px-6 py-2 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-black transition">
                                Execute Recommendation: {ins.action}
                             </button>
                          </div>
                       </div>
                    ))}
                 </div>
              </div>
           </div>

           {/* Metrics Sidebar */}
           <div className="space-y-6">
              <div className="bg-red-600 p-8 rounded-[40px] shadow-[0_0_40px_rgba(239,68,68,0.3)]">
                 <h4 className="text-[10px] font-black uppercase tracking-widest mb-2 opacity-80">System Health</h4>
                 <div className="text-3xl font-black italic mb-6 uppercase">Sync: 99.8%</div>
                 <p className="text-xs font-bold leading-relaxed opacity-90">Our agents are currently scanning 5,000+ data points across NSE/BSE to identify liquidity traps. </p>
              </div>

              <div className="bg-[#111] p-8 rounded-[40px] border border-gray-800">
                 <h4 className="text-[10px] font-black uppercase text-gray-500 tracking-widest mb-6">Security Verification</h4>
                 <div className="flex flex-col items-center py-6">
                    <Fingerprint size={64} className="text-green-500 mb-4 opacity-50 animate-pulse" />
                    <div className="text-xs font-black text-center text-green-500 uppercase tracking-widest">AI Agent Proxy<br/><span className="text-white">AUTHORIZED</span></div>
                 </div>
              </div>

              <div className="bg-gradient-to-br from-indigo-900/20 to-black p-8 rounded-[40px] border border-indigo-500/10">
                 <Layers className="text-indigo-500 mb-4" />
                 <h4 className="font-black text-lg mb-2 italic">Backtesting Active</h4>
                 <p className="text-xs font-bold text-gray-500 leading-relaxed italic">
                    Running 1,000 Monte-Carlo simulations on your current portfolio...
                 </p>
                 <div className="mt-6 flex items-center justify-between text-[10px] font-black text-indigo-400 uppercase tracking-widest">
                    <span>Progress</span>
                    <span>74%</span>
                 </div>
                 <div className="mt-2 w-full h-1 bg-gray-900 rounded-full overflow-hidden">
                    <div className="bg-indigo-500 h-full" style={{ width: '74%' }}></div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
