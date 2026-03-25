"use client";

import { useEffect, useState } from "react";
import { PieChart, TrendingUp, ShieldCheck, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function WealthDashboard() {
  const [wealthData, setWealthData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { api } = await import("@/lib/api");
        const res = await api.get(`/data/wealth/dashboard`);
        setWealthData(res.data);
      } catch (err) {
        console.error("Wealth Hub Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-gray-800 border-t-amber-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  const mutualFunds = wealthData?.mutual_funds || [];
  const sips = wealthData?.sips || [];

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <Navbar userType={"investor"} />

      <main className="max-w-[1400px] mx-auto p-6 lg:p-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 border-b border-gray-800 pb-6 gap-6">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight flex items-center gap-3 text-amber-500">
              <PieChart size={36}/> AI Wealth Matrix
            </h1>
            <p className="text-gray-400 mt-2 font-semibold">Hyper-Curated Mutual Funds • High CAGR SIPs • Algorithmic Portfolios</p>
          </div>
          <button className="bg-amber-500 hover:bg-amber-400 text-black px-6 py-3 rounded-xl font-bold transition shadow-[0_0_15px_rgba(245,158,11,0.3)]">
             Start AI SIP Investment
          </button>
        </div>

        {/* Mutual Funds Grid */}
        <section className="mb-14">
           <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 border-l-4 border-amber-500 pl-3">
             <ShieldCheck size={24} className="text-amber-500"/> Direct Mutual Funds Topping Charts
           </h2>
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
             {mutualFunds.map((fund: any, i: number) => (
               <div key={i} className="bg-[#111] border border-gray-800 hover:border-amber-500/50 rounded-2xl p-6 transition group relative">
                 <div className="flex justify-between items-start mb-4">
                   <div>
                     <span className="text-[10px] font-bold uppercase tracking-wider text-amber-500 bg-amber-500/10 px-2 py-1 rounded">
                       {fund.category}
                     </span>
                     <h3 className="text-xl font-bold text-gray-100 mt-2">{fund.name}</h3>
                   </div>
                   <div className="text-right">
                     <span className="text-2xl font-black text-emerald-400">{fund.cagr_3y}</span>
                     <p className="text-[10px] text-gray-500 uppercase">3Y Returns</p>
                   </div>
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4 mt-6">
                   <div className="bg-gray-900 rounded-lg p-3">
                     <p className="text-xs text-gray-500">Fund Size</p>
                     <p className="font-bold text-gray-200">{fund.fund_size}</p>
                   </div>
                   <div className="bg-gray-900 rounded-lg p-3">
                     <p className="text-xs text-gray-500">Expense Ratio</p>
                     <p className="font-bold text-gray-200">{fund.expense_ratio}</p>
                   </div>
                   <div className="bg-gray-900 rounded-lg p-3">
                     <p className="text-xs text-gray-500">Current NAV</p>
                     <p className="font-bold text-gray-200">{fund.nav}</p>
                   </div>
                   <div className="bg-gray-900 rounded-lg p-3">
                     <p className="text-xs text-gray-500">Risk Profile</p>
                     <p className="font-bold text-red-400">{fund.risk}</p>
                   </div>
                 </div>

                 <button className="w-full mt-6 bg-gray-800 hover:bg-amber-500 hover:text-black text-white font-bold py-3 rounded-lg flex justify-center items-center gap-2 transition">
                   Invest Now <TrendingUp size={16}/>
                 </button>
               </div>
             ))}
           </div>
        </section>

        {/* SIP Combos */}
        <section>
           <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 border-l-4 border-emerald-500 pl-3">
             <Zap size={24} className="text-emerald-500"/> Algorithmic SIP Baskets
           </h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             {sips.map((sip: any, i: number) => (
               <div key={i} className="bg-gradient-to-br from-[#111] to-gray-900 border border-gray-800 rounded-xl p-6 hover:shadow-[0_0_20px_rgba(16,185,129,0.1)] transition cursor-pointer">
                  <h3 className="text-xl font-bold text-white mb-1">{sip.title}</h3>
                  <p className="text-sm text-emerald-400 font-semibold mb-4">{sip.type} Strategy</p>
                  
                  <div className="space-y-3 pt-4 border-t border-gray-800">
                    <p className="text-sm text-gray-400 flex justify-between">
                      Allocation: <span className="text-gray-200 font-semibold text-right">{sip.allocation}</span>
                    </p>
                    <p className="text-sm text-gray-400 flex justify-between">
                      Min Amount: <span className="text-gray-200 font-semibold text-right">{sip.min_amount}</span>
                    </p>
                  </div>
               </div>
             ))}
           </div>
        </section>

      </main>
    </div>
  );
}
