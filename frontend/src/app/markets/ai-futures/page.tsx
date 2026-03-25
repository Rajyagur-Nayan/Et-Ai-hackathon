"use client";

import { useState } from "react";
import { 
  Rocket, 
  BrainCircuit, 
  ArrowRight, 
  Target, 
  ShieldCheck, 
  TrendingUp, 
  AlertTriangle,
  ChevronRight,
  Calculator,
  X,
  BadgePercent,
  Zap,
  Sparkles,
  ShoppingBag,
  Store,
  CheckCircle
} from "lucide-react";

export default function AIFuturesPage() {
  const [showModal, setShowModal] = useState(false);
  const [showMarketModal, setShowMarketModal] = useState(false);
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [showMarketplaceModal, setShowMarketplaceModal] = useState(false);
  
  const [formData, setFormData] = useState({
    age: 25,
    profession: "Software Engineer",
    income: 30000,
    expenses: 20000,
    savings: 100000,
    goal: "wealth creation",
    risk: "medium",
    duration_years: 5,
    employment: "salaried"
  });
  
  const [marketQuery, setMarketQuery] = useState("");
  const [result, setResult] = useState<any>(null);
  const [marketResult, setMarketResult] = useState<any>(null);
  const [offerResult, setOfferResult] = useState<any>(null);
  const [marketplaceResult, setMarketplaceResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setMarketResult(null);
    setOfferResult(null);
    setMarketplaceResult(null);
    try {
      const { api } = await import("@/lib/api");
      const res = await api.post("/financial-agent/analyze", formData);
      setResult(res.data);
      setShowModal(false);
    } catch (err) {
      console.error(err);
      alert("Failed to analyze finances. Please check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleMarketSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setMarketResult(null);
    setOfferResult(null);
    setMarketplaceResult(null);
    try {
      const { api } = await import("@/lib/api");
      const res = await api.post("/market-agent/analyze", { query: marketQuery });
      setMarketResult(res.data);
      setShowMarketModal(false);
    } catch (err) {
      console.error(err);
      alert("Market analysis failed. Please check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleOfferSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setMarketResult(null);
    setOfferResult(null);
    setMarketplaceResult(null);
    
    const payload = {
      user_profile: {
        age: formData.age,
        profession: formData.profession,
        income: formData.income,
        goal: formData.goal,
        risk: formData.risk
      },
      user_activity: {
        visited_pages: ["/markets/stocks", "/wealth/sip-calculator"],
        clicked_items: ["Reliance Industries", "Nifty 50 Index"],
        time_spent: "15 minutes"
      },
      market_data: {
        trend: "bullish",
        top_sector: "IT & Energy"
      }
    };

    try {
      const { api } = await import("@/lib/api");
      const res = await api.post("/offers", payload);
      setOfferResult(res.data);
      setShowOfferModal(false);
    } catch (err) {
      console.error(err);
      alert("Offer generation failed. Please check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleMarketplaceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setMarketResult(null);
    setOfferResult(null);
    setMarketplaceResult(null);

    const payload = {
        age: formData.age,
        income: formData.income,
        goal: formData.goal,
        risk: formData.risk,
        employment: formData.employment
    };

    try {
      const { api } = await import("@/lib/api");
      const res = await api.post("/marketplace-agent/analyze", payload);
      setMarketplaceResult(res.data);
      setShowMarketplaceModal(false);
    } catch (err) {
      console.error(err);
      alert("Marketplace scan failed. Please check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  const renderAdviceValue = (val: any) => {
    if (typeof val === "string") return val;
    if (typeof val === "object" && val !== null) {
       return Object.entries(val).map(([k, v]) => `${k}: ${v}`).join(", ");
    }
    return JSON.stringify(val);
  };

  return (
    <div className="bg-[#0a0a0a] min-h-screen p-8 text-white font-sans selection:bg-red-500/30">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 border-b border-gray-800 pb-8">
           <div className="flex items-center gap-5">
              <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-indigo-700 rounded-3xl flex items-center justify-center shadow-[0_0_30px_rgba(239,68,68,0.4)] animate-pulse">
                <Rocket size={32} />
              </div>
              <div>
                 <h1 className="text-5xl font-black italic tracking-tighter uppercase leading-none bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-gray-500">AI Futures</h1>
                 <p className="text-xs text-red-500 font-bold mt-2 tracking-[0.3em] uppercase opacity-80 underline underline-offset-4 decoration-red-500/50">Next-Gen Predictive Agents</p>
              </div>
           </div>
        </div>

        {/* Categories Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-black mb-8 flex items-center gap-3">
             <span className="w-2 h-8 bg-red-600 rounded-full"></span>
             AI Agent Models
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             {/* Financial Navigator Agent Card */}
             <div className="group relative bg-[#111] p-1 rounded-[40px] overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(239,68,68,0.2)]">
                <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative bg-[#0a0a0a] p-6 rounded-[38px] h-full border border-gray-800 flex flex-col">
                   <div className="w-12 h-12 bg-red-600/10 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-red-600 transition-colors duration-500">
                      <BrainCircuit size={24} className="text-red-500 group-hover:text-white" />
                   </div>
                   <h3 className="text-xl font-black mb-2 italic tracking-tight uppercase">Navigator</h3>
                   <p className="text-gray-400 text-[10px] leading-relaxed mb-6 font-medium">
                      Financial health & SIP strategy via llama-3.3-70b.
                   </p>
                   <div className="mt-auto">
                      <button 
                        onClick={() => setShowModal(true)}
                        className="w-full py-3 bg-white text-black rounded-[18px] font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-2 hover:bg-red-600 hover:text-white transition-all group/btn"
                      >
                         Initialize <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                   </div>
                </div>
             </div>

             {/* Market Pulse Agent Card */}
             <div className="group relative bg-[#111] p-1 rounded-[40px] overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(59,130,246,0.2)]">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative bg-[#0a0a0a] p-6 rounded-[38px] h-full border border-gray-800 flex flex-col">
                   <div className="w-12 h-12 bg-blue-600/10 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-blue-600 transition-colors duration-500">
                      <TrendingUp size={24} className="text-blue-500 group-hover:text-white" />
                   </div>
                   <h3 className="text-xl font-black mb-2 italic tracking-tight uppercase">Market Pulse</h3>
                   <p className="text-gray-400 text-[10px] leading-relaxed mb-6 font-medium">
                      Live stock analysis & sentiment extraction.
                   </p>
                   <div className="mt-auto">
                      <button 
                        onClick={() => setShowMarketModal(true)}
                        className="w-full py-3 bg-white text-black rounded-[18px] font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-2 hover:bg-blue-600 hover:text-white transition-all group/btn"
                      >
                         Deploy <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                   </div>
                </div>
             </div>

             {/* Cross-Sell Agent Card */}
             <div className="group relative bg-[#111] p-1 rounded-[40px] overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(168,85,247,0.2)]">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative bg-[#0a0a0a] p-6 rounded-[38px] h-full border border-gray-800 flex flex-col">
                   <div className="w-12 h-12 bg-purple-600/10 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-purple-600 transition-colors duration-500">
                      <BadgePercent size={24} className="text-purple-500 group-hover:text-white" />
                   </div>
                   <h3 className="text-xl font-black mb-2 italic tracking-tight uppercase">Cross-Sell</h3>
                   <p className="text-gray-400 text-[10px] leading-relaxed mb-6 font-medium">
                      Personalized offers based on behavior.
                   </p>
                   <div className="mt-auto">
                      <button 
                        onClick={() => setShowOfferModal(true)}
                        className="w-full py-3 bg-white text-black rounded-[18px] font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-2 hover:bg-purple-600 hover:text-white transition-all group/btn"
                      >
                         Unlock <Sparkles size={14} className="group-hover/btn:scale-110 transition-transform" />
                      </button>
                   </div>
                </div>
             </div>

             {/* Marketplace Agent Card (NEW) */}
             <div className="group relative bg-[#111] p-1 rounded-[40px] overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(16,185,129,0.2)]">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative bg-[#0a0a0a] p-6 rounded-[38px] h-full border border-gray-800 flex flex-col">
                   <div className="w-12 h-12 bg-emerald-600/10 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-emerald-600 transition-colors duration-500">
                      <ShoppingBag size={24} className="text-emerald-500 group-hover:text-white" />
                   </div>
                   <h3 className="text-xl font-black mb-2 italic tracking-tight uppercase">Marketplace</h3>
                   <p className="text-gray-400 text-[10px] leading-relaxed mb-6 font-medium">
                      Live loan & insurance scraping + AI advice.
                   </p>
                   <div className="mt-auto">
                      <button 
                        onClick={() => setShowMarketplaceModal(true)}
                        className="w-full py-3 bg-white text-black rounded-[18px] font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-2 hover:bg-emerald-600 hover:text-white transition-all group/btn"
                      >
                         Scan Market <Store size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* Financial Profile Modal */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <div className="bg-[#111] w-full max-w-2xl rounded-[40px] border border-gray-800 shadow-2xl overflow-hidden relative">
               <button onClick={() => setShowModal(false)} className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-full transition"><X size={20} /></button>
               <div className="p-10">
                  <h3 className="text-3xl font-black italic mb-2 uppercase flex items-center gap-3"><Calculator className="text-red-500" /> Profile Setup</h3>
                  <p className="text-gray-500 text-sm mb-8 font-bold tracking-wide uppercase">Input your data to generate financial strategy</p>
                  <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Age</label>
                        <input type="number" value={formData.age || ""} onChange={(e) => setFormData({...formData, age: parseInt(e.target.value)})} className="w-full bg-black border border-gray-800 rounded-2xl p-4 text-white font-bold focus:border-red-500 outline-none transition" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Monthly Income (₹)</label>
                        <input type="number" value={formData.income || ""} onChange={(e) => setFormData({...formData, income: parseFloat(e.target.value)})} className="w-full bg-black border border-gray-800 rounded-2xl p-4 text-white font-bold focus:border-red-500 outline-none transition" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Monthly Expenses (₹)</label>
                        <input type="number" value={formData.expenses || ""} onChange={(e) => setFormData({...formData, expenses: parseFloat(e.target.value)})} className="w-full bg-black border border-gray-800 rounded-2xl p-4 text-white font-bold focus:border-red-500 outline-none transition" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Current Savings (₹)</label>
                        <input type="number" value={formData.savings || ""} onChange={(e) => setFormData({...formData, savings: parseFloat(e.target.value)})} className="w-full bg-black border border-gray-800 rounded-2xl p-4 text-white font-bold focus:border-red-500 outline-none transition" />
                     </div>
                     <div className="md:col-span-2 mt-4">
                        <button disabled={loading} className="w-full py-5 bg-red-600 rounded-[24px] font-black uppercase text-sm tracking-[0.2em] shadow-[0_0_20px_rgba(239,68,68,0.4)] hover:bg-red-700 transition disabled:opacity-50">
                           {loading ? "COMMUNICATING..." : "EXECUTE ANALYSIS"}
                        </button>
                     </div>
                  </form>
               </div>
            </div>
          </div>
        )}

        {/* Market Agent Modal */}
        {showMarketModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <div className="bg-[#111] w-full max-w-xl rounded-[40px] border border-gray-800 shadow-2xl overflow-hidden relative">
               <button onClick={() => setShowMarketModal(false)} className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-full transition"><X size={20} /></button>
               <div className="p-10">
                  <h3 className="text-3xl font-black italic mb-2 uppercase flex items-center gap-3"><TrendingUp className="text-blue-500" /> Market Scan</h3>
                  <textarea rows={3} placeholder="Should I invest in Reliance? Analyze NIFTY 50..." value={marketQuery} onChange={(e) => setMarketQuery(e.target.value)} className="w-full bg-black border border-gray-800 rounded-2xl p-4 text-white font-bold focus:border-blue-500 outline-none transition resize-none mb-6" />
                  <button onClick={handleMarketSubmit} disabled={loading || !marketQuery} className="w-full py-5 bg-blue-600 rounded-[24px] font-black uppercase text-sm tracking-[0.2em] shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:bg-blue-700 transition disabled:opacity-50">
                     {loading ? "SCANNING..." : "RUN AI SCAN"}
                  </button>
               </div>
            </div>
          </div>
        )}

        {/* Cross-Sell Modal */}
        {showOfferModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <div className="bg-[#111] w-full max-w-2xl rounded-[40px] border border-gray-800 shadow-2xl overflow-hidden relative">
               <button onClick={() => setShowOfferModal(false)} className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-full transition"><X size={20} /></button>
               <div className="p-10">
                  <h3 className="text-3xl font-black italic mb-2 uppercase flex items-center gap-3"><BadgePercent className="text-purple-500" /> Unlock Offers</h3>
                  <form onSubmit={handleOfferSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <input type="text" placeholder="Profession" value={formData.profession} onChange={(e) => setFormData({...formData, profession: e.target.value})} className="w-full bg-black border border-gray-800 rounded-2xl p-4 text-white font-bold outline-none" />
                     <input type="number" placeholder="Income" value={formData.income} onChange={(e) => setFormData({...formData, income: parseFloat(e.target.value)})} className="w-full bg-black border border-gray-800 rounded-2xl p-4 text-white font-bold outline-none" />
                     <button className="md:col-span-2 py-5 bg-purple-600 rounded-[24px] font-black uppercase text-sm tracking-[0.2em] flex items-center justify-center gap-3">
                        {loading ? "UNLOCKING..." : <><Zap size={18} /> GENERATE OFFERS</>}
                     </button>
                  </form>
               </div>
            </div>
          </div>
        )}

        {/* Marketplace Modal (NEW) */}
        {showMarketplaceModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <div className="bg-[#111] w-full max-w-2xl rounded-[40px] border border-gray-800 shadow-2xl overflow-hidden relative">
               <button onClick={() => setShowMarketplaceModal(false)} className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-full transition"><X size={20} /></button>
               <div className="p-10">
                  <h3 className="text-3xl font-black italic mb-2 uppercase flex items-center gap-3"><ShoppingBag className="text-emerald-500" /> Marketplace Advisor</h3>
                  <p className="text-gray-500 text-xs mb-8 font-bold tracking-widest uppercase">Live loan & insurance scraping for personalized advice</p>
                  <form onSubmit={handleMarketplaceSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-gray-400">Employment</label>
                        <select value={formData.employment} onChange={(e) => setFormData({...formData, employment: e.target.value})} className="w-full bg-black border border-gray-800 rounded-2xl p-4 text-white font-bold outline-none">
                           <option value="salaried">Salaried</option>
                           <option value="self-employed">Self-Employed</option>
                           <option value="student">Student</option>
                        </select>
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-gray-400">Goal</label>
                        <input type="text" value={formData.goal} onChange={(e) => setFormData({...formData, goal: e.target.value})} className="w-full bg-black border border-gray-800 rounded-2xl p-4 text-white font-bold outline-none" />
                     </div>
                     <button className="md:col-span-2 py-5 bg-emerald-600 rounded-[24px] font-black uppercase text-sm tracking-[0.2em] flex items-center justify-center gap-3">
                        {loading ? "SCRAPING LIVE DATA..." : <><Store size={18} /> RECOMMEND BEST OPTIONS</>}
                     </button>
                  </form>
               </div>
            </div>
          </div>
        )}

        {/* Results Sections */}
        {result && (
          <div className="mt-12 p-10 bg-[#111] border border-red-500/20 rounded-[50px] animate-in slide-in-from-bottom-5">
             <h2 className="text-3xl font-black italic uppercase mb-8 flex items-center gap-4"><Target className="text-red-500" /> AI Diagnostic</h2>
             <p className="text-gray-300 text-lg leading-relaxed font-medium mb-8">"{result.ai_advice.advice}"</p>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-8 bg-black/40 rounded-3xl border border-gray-800">
                   <p className="text-[10px] font-black uppercase text-gray-500 mb-2">Target SIP</p>
                   <h4 className="text-3xl font-black text-green-500 italic">₹{result.calculations.monthly_sip_target}</h4>
                </div>
                <div className="p-8 bg-black/40 rounded-3xl border border-gray-800">
                   <p className="text-[10px] font-black uppercase text-gray-500 mb-2">Savings Rate</p>
                   <h4 className="text-3xl font-black text-blue-500 italic">{result.calculations.savings_rate}%</h4>
                </div>
                <div className="p-8 bg-black/40 rounded-3xl border border-gray-800">
                   <p className="text-[10px] font-black uppercase text-gray-500 mb-2">Est. Tax</p>
                   <h4 className="text-3xl font-black text-red-400 italic">₹{result.calculations.annual_tax_estimate}</h4>
                </div>
             </div>
          </div>
        )}

        {marketResult && (
          <div className="mt-12 p-10 bg-[#111] border border-blue-500/20 rounded-[50px] animate-in slide-in-from-bottom-5">
             <h2 className="text-3xl font-black italic uppercase mb-8 flex items-center gap-4"><TrendingUp className="text-blue-500" /> Market Intelligence</h2>
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <div>
                   <h4 className="text-4xl font-black italic text-blue-500 mb-4">{marketResult?.analysis?.recommendation}</h4>
                   <p className="text-gray-300 text-sm leading-loose">{marketResult?.analysis?.analysis}</p>
                </div>
                <div className="space-y-4">
                   <div className="p-6 bg-black/40 rounded-3xl border border-gray-800">
                      <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Live Context</span>
                      <p className="text-xl font-black text-white mt-1">₹{marketResult?.raw_data?.stock?.current_price || marketResult?.raw_data?.market?.value}</p>
                   </div>
                   <div className="p-6 bg-black/40 rounded-3xl border border-gray-800">
                      <span className="text-[10px] font-black text-red-500 uppercase tracking-widest">News Headlines</span>
                      <ul className="mt-2 text-[10px] text-gray-400 space-y-1">
                         {marketResult?.raw_data?.news?.map((n: string, i: number) => <li key={i}>• {n}</li>)}
                      </ul>
                   </div>
                </div>
             </div>
          </div>
        )}

        {offerResult && (
          <div className="mt-12 animate-in slide-in-from-bottom-5">
             <h2 className="text-3xl font-black italic uppercase mb-8 flex items-center gap-4"><BadgePercent className="text-purple-500" /> AI Matches</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {offerResult.offers.map((offer: any, idx: number) => (
                  <div key={idx} className="bg-[#111] border border-gray-800 p-8 rounded-[40px] hover:border-purple-500/50 transition-all">
                     <span className="text-[10px] font-black uppercase text-purple-500 mb-2 inline-block">{offer.type}</span>
                     <h4 className="text-xl font-black italic mb-3">{offer.title}</h4>
                     <p className="text-gray-400 text-xs leading-relaxed">{offer.description}</p>
                  </div>
                ))}
             </div>
          </div>
        )}

        {/* Marketplace Results (NEW) */}
        {marketplaceResult && (
          <div className="mt-12 p-10 bg-gradient-to-br from-emerald-900/10 to-[#111] border border-emerald-500/30 rounded-[50px] animate-in slide-in-from-bottom-5">
             <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
                <div className="flex items-center gap-4">
                   <Store className="text-emerald-500" size={32} />
                   <div>
                      <h2 className="text-2xl font-black italic uppercase">Marketplace Recommendation</h2>
                      <p className="text-emerald-500/60 text-[10px] font-black uppercase tracking-widest">Live Scraped Analysis via Groq</p>
                   </div>
                </div>
                <div className="bg-emerald-600/20 px-6 py-2 rounded-full border border-emerald-500/50 flex items-center gap-3">
                   <CheckCircle className="text-emerald-500" size={16} />
                   <span className="text-xs font-black italic tracking-tight">{marketplaceResult.recommendation}</span>
                </div>
             </div>

             <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8 space-y-8">
                   <div className="p-8 bg-black/40 rounded-[35px] border border-gray-800">
                      <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Personalized Reasoning</h4>
                      <p className="text-gray-300 text-lg leading-loose font-medium italic">
                         "{marketplaceResult.analysis}"
                      </p>
                   </div>
                   
                   <div className="p-8 bg-emerald-600/5 rounded-[35px] border border-emerald-500/20">
                      <h4 className="text-xs font-black text-emerald-500 uppercase tracking-widest mb-4">Strategic Advantage</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">
                         {marketplaceResult.alternative}
                      </p>
                   </div>
                </div>

                <div className="lg:col-span-4 space-y-6">
                   <div className="p-8 bg-black border border-emerald-500/50 rounded-[35px] shadow-[0_0_30px_rgba(16,185,129,0.1)]">
                      <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-6">Winner Stats</p>
                      <div className="space-y-6">
                         <div>
                            <p className="text-gray-500 text-[10px] font-bold uppercase">Provider</p>
                            <h5 className="text-2xl font-black italic">{marketplaceResult.details.provider}</h5>
                         </div>
                         <div>
                            <p className="text-gray-500 text-[10px] font-bold uppercase">Rate / Premium</p>
                            <h5 className="text-4xl font-black text-white italic">{marketplaceResult.details.value}</h5>
                         </div>
                         <div className="pt-4 border-t border-gray-800">
                            <span className="bg-emerald-600 text-[8px] font-black uppercase px-3 py-1 rounded-full">Best in Market</span>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
}
