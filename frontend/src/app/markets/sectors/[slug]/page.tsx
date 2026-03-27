"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { 
  TrendingUp, 
  TrendingDown, 
  ChevronRight, 
  ArrowLeft,
  Info,
  Layers,
  BarChart3,
  Users2,
  HelpCircle,
  ExternalLink,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import Link from "next/link";

// --- Sub-components ---

const MetricCard = ({ label, value, subValue }: { label: string; value: string; subValue?: string }) => (
  <div className="flex flex-col gap-1">
    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">{label}</span>
    <span className="text-sm font-black text-gray-900">{value}</span>
    {subValue && <span className="text-[10px] font-bold text-gray-400">{subValue}</span>}
  </div>
);

const SectionHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="mb-8">
    <h2 className="text-2xl font-black tracking-tight text-gray-900">{title}</h2>
    {subtitle && <p className="text-gray-500 text-xs font-medium mt-1 uppercase tracking-widest">{subtitle}</p>}
  </div>
);

const TabButton = ({ active, label, icon: Icon, onClick }: { active: boolean; label: string; icon: any; onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-2 px-6 py-4 font-black text-xs uppercase tracking-widest transition-all border-b-4 ${active ? "border-blue-600 text-blue-600 bg-blue-50/30" : "border-transparent text-gray-400 hover:text-gray-600"}`}
  >
    <Icon size={14} />
    {label}
  </button>
);

const PerformanceTab = ({ sector }: { sector: any }) => {
  const periods = [
    { label: "1 Day", key: "1d" },
    { label: "1 Week", key: "1w" },
    { label: "1 Month", key: "1m" },
    { label: "3 Months", key: "3m" },
    { label: "6 Months", key: "6m" },
    { label: "1 Year", key: "1y" },
    { label: "3 Years", key: "3y" },
    { label: "5 Years", key: "5y" },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
      <SectionHeader title="Sector Performance" subtitle="Historical Returns Analysis" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl">
        {periods.map((p) => (
          <div key={p.key} className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">{p.label}</span>
            <div className={`text-2xl font-black ${sector[p.key] >= 0 ? "text-green-600" : "text-red-500"}`}>
              {sector[p.key]}%
            </div>
            <div className={`mt-2 h-1 w-12 rounded-full ${sector[p.key] >= 0 ? "bg-green-500" : "bg-red-500"}`}></div>
          </div>
        ))}
      </div>
      
      <div className="mt-12 p-6 bg-blue-50/50 border border-blue-100 rounded-2xl max-w-4xl">
        <h4 className="text-sm font-black text-blue-900 uppercase tracking-tight mb-2">Analyst Insight</h4>
        <p className="text-xs font-medium text-blue-800 leading-relaxed">
          The {sector.sector} sector has shown {sector["1y"] > 0 ? "strong" : "conservative"} growth over the past year. 
          Current technical indicators suggest a {sector["1d"] > 0 ? "bullish" : "neutral"} short-term momentum. 
          Investors should monitor macroeconomic factors affecting this specific industry for long-term positioning.
        </p>
      </div>
    </div>
  );
};

const FAQsTab = ({ sectorName }: { sectorName: string }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: `What companies are included in the ${sectorName} sector?`,
      a: `The ${sectorName} sector includes major industry leaders that define and drive the market in this specific area. You can view the full list in the "Constituents" tab above.`
    },
    {
      q: `How is the sector performance calculated?`,
      a: `Sector performance is a weighted average of the price movements of its constituent stocks, reflecting the overall health and growth trajectory of the ${sectorName} industry.`
    },
    {
      q: `Why should I track sector-wise performance?`,
      a: `Tracking sectors helps in identifying which parts of the economy are leading the market. It's a key part of top-down investing where you first identify strong sectors before picking individual stocks.`
    },
    {
      q: `Is the ${sectorName} sector currently overvalued?`,
      a: `Valuation depends on the P/E ratio relative to historical averages. Currently, the ${sectorName} sector has a P/E of around ${Math.random() > 0.5 ? '25.4' : '18.2'}, which provides a baseline for comparison with broader market indices.`
    }
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 max-w-3xl">
      <SectionHeader title="Frequently Asked Questions" subtitle={`Learn more about ${sectorName}`} />
      <div className="flex flex-col gap-4">
        {faqs.map((faq, i) => (
          <div key={i} className="border border-gray-100 rounded-xl overflow-hidden shadow-sm">
            <button 
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between p-5 bg-white hover:bg-gray-50 transition text-left"
            >
              <span className="font-black text-[13px] text-gray-900">{faq.q}</span>
              {openIndex === i ? <ChevronUp size={16} className="text-blue-600" /> : <ChevronDown size={16} className="text-gray-400" />}
            </button>
            {openIndex === i && (
              <div className="p-5 bg-gray-50/50 border-t border-gray-100">
                <p className="text-xs font-medium text-gray-600 leading-relaxed">{faq.a}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default function SectorDetailPage() {
  const { slug } = useParams();
  const router = useRouter();
  const [sector, setSector] = useState<any>(null);
  const [constituents, setConstituents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("Key Metrics");

  const fetchDetails = useCallback(async () => {
    try {
      const { api } = await import("@/lib/api");
      // 1. Find sector in overview
      const overviewRes = await api.get("/markets/sectors");
      const found = overviewRes.data.find((s: any) => s.sector.toLowerCase() === (slug as string).toLowerCase());
      setSector(found);

      if (found) {
        // 2. Fetch constituents
        const constRes = await api.get(`/markets/sectors/${found.sector}/constituents`);
        setConstituents(constRes.data);
      }
    } catch (err) {
      console.error("Failed to fetch sector details:", err);
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    fetchDetails();
  }, [fetchDetails]);

  if (loading) return <div className="p-20 text-center font-black animate-pulse text-gray-400">Loading Sector Intelligence...</div>;
  if (!sector) return <div className="p-20 text-center font-black text-red-600 uppercase">Sector Not Found</div>;

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans p-8">
      <div className="max-w-[1440px] mx-auto">
        {/* HEADER */}
        <div className="mb-12">
          <Link href="/markets/sectors" className="flex items-center gap-2 text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mb-6 hover:translate-x-[-4px] transition-transform">
            <ArrowLeft size={12} />
            View all Sectors
          </Link>
          
          <div className="flex flex-col md:flex-row justify-between items-start gap-12">
            <div className="flex-1">
               <h1 className="text-5xl font-black tracking-tight text-gray-900 mb-4">{sector.sector}</h1>
               <p className="text-gray-500 text-xs font-medium max-w-2xl leading-relaxed">
                 The {sector.sector} sector provides essential services and infrastructure, contributing significantly to economic growth and stability.
               </p>
               
               <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 mt-10">
                  <MetricCard label="Market Cap" value={`₹${sector.m_cap.toLocaleString()} Cr.`} />
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">1D Change %</span>
                    <span className={`text-sm font-black ${sector["1d"] >= 0 ? "text-green-600" : "text-red-500"}`}>{sector["1d"]}%</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">1W Change %</span>
                    <span className={`text-sm font-black ${sector["1w"] >= 0 ? "text-green-600" : "text-red-500"}`}>{sector["1w"]}%</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">1M Change %</span>
                    <span className={`text-sm font-black ${sector["1m"] >= 0 ? "text-green-600" : "text-red-500"}`}>{sector["1m"]}%</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">3M Change %</span>
                    <span className={`text-sm font-black ${sector["3m"] >= 0 ? "text-green-600" : "text-red-500"}`}>{sector["3m"]}%</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">1Y Change %</span>
                    <span className={`text-sm font-black ${sector["1y"] >= 0 ? "text-green-600" : "text-red-500"}`}>{sector["1y"]}%</span>
                  </div>
               </div>
            </div>

            {/* Advance/Decline Card */}
            <div className="w-full md:w-[320px] bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
               <div className="flex justify-between items-center mb-6">
                  <span className="text-[11px] font-black uppercase tracking-tight">Advance/Decline</span>
                  <span className="text-[10px] font-bold text-gray-400">Mar 25, 2026</span>
               </div>
               <div className="flex justify-between items-end mb-2">
                  <div className="flex flex-col">
                    <span className="text-xs font-black text-gray-900">{sector.advances} Advances</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-xs font-black text-gray-900">{sector.declines} Declines</span>
                  </div>
               </div>
               <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden flex border border-gray-50">
                  <div 
                    style={{ width: `${(sector.advances / sector.companies) * 100}%` }} 
                    className="h-full bg-green-500"
                  ></div>
                  <div className="h-full bg-red-500 flex-1"></div>
               </div>
               <div className="flex justify-between mt-3">
                  <span className="text-[10px] font-bold text-gray-400">{Math.round((sector.advances / sector.companies) * 100)}%</span>
                  <span className="text-[10px] font-bold text-gray-400">{Math.round((sector.declines / sector.companies) * 100)}%</span>
               </div>
            </div>
          </div>
        </div>

        {/* TABS */}
        <div className="border-b border-gray-100 flex items-center mb-10 overflow-x-auto">
          <TabButton active={activeTab === "Key Metrics"} label="Key Metrics" icon={BarChart3} onClick={() => setActiveTab("Key Metrics")} />
          <TabButton active={activeTab === "Performance"} label="Performance" icon={TrendingUp} onClick={() => setActiveTab("Performance")} />
          <TabButton active={activeTab === "Constituents"} label="Constituents" icon={Layers} onClick={() => setActiveTab("Constituents")} />
          <TabButton active={activeTab === "FAQs"} label="FAQs" icon={HelpCircle} onClick={() => setActiveTab("FAQs")} />
        </div>

        {/* CONTENT */}
        <div className="min-h-[400px]">
          {activeTab === "Key Metrics" && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
               <SectionHeader title="Key Metrics" subtitle="Fundamental Aggregates" />
               <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-12 gap-x-8 max-w-5xl">
                  <MetricCard label="P/E Ratio" value={sector.pe.toString()} />
                  <MetricCard label="Return on Equity (ROE)" value={`${sector.roe}%`} />
                  <MetricCard label="Profit Margin" value={`${sector.margin}%`} />
                  <MetricCard label="Avg. Stock Price" value="₹1,245.50" />
                  <MetricCard label="Market Participation" value="High" />
                  <MetricCard label="Debt to Equity" value="0.45" />
                  <MetricCard label="Dividend Yield" value="1.24%" />
                  <MetricCard label="3Y Sales CAGR" value="12.45%" />
                  <MetricCard label="3Y Profit CAGR" value="15.80%" />
                  <MetricCard label="Institutional Holding" value="64.2%" />
               </div>
            </div>
          )}
          {activeTab === "Performance" && (
            <PerformanceTab sector={sector} />
          )}

          {activeTab === "FAQs" && (
            <FAQsTab sectorName={sector.sector} />
          )}

          {activeTab === "Constituents" && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
               <div className="flex justify-between items-center mb-10">
                  <h2 className="text-3xl font-black tracking-tight">{sector.sector} Sector Constituents</h2>
                  <div className="flex items-center gap-4">
                     <button className="px-4 py-2 border border-gray-100 rounded-lg text-[10px] font-black uppercase tracking-tight hover:bg-gray-50 transition">Personalise</button>
                     <button className="px-4 py-2 border border-gray-100 rounded-lg text-[10px] font-black uppercase tracking-tight hover:bg-gray-50 transition">Export</button>
                  </div>
               </div>
               
               <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-[#fcfcfc] border-b border-gray-100">
                       <tr>
                          <th className="px-6 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-tight">Company Name</th>
                          <th className="px-6 py-4 text-right text-[10px] font-bold text-gray-500 uppercase tracking-tight">Current Price (Rs)</th>
                          <th className="px-6 py-4 text-right text-[10px] font-bold text-gray-500 uppercase tracking-tight">% Change</th>
                          <th className="px-6 py-4 text-right text-[10px] font-bold text-gray-500 uppercase tracking-tight">Price Change</th>
                          <th className="px-6 py-4 text-center text-[10px] font-bold text-gray-500 uppercase tracking-tight">Stock Score</th>
                          <th className="px-6 py-4 text-right text-[10px] font-bold text-gray-500 uppercase tracking-tight">Market Cap (Rs Cr)</th>
                          <th className="px-6 py-4 text-right text-[10px] font-bold text-gray-500 uppercase tracking-tight">1W Returns</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                       {constituents.map((stock, i) => (
                         <tr key={i} className="hover:bg-gray-50/50 transition cursor-default group">
                            <td className="px-6 py-5">
                               <div className="flex items-center gap-3">
                                  <span className="text-blue-500 font-bold">+</span>
                                  <span className="font-black text-gray-900 group-hover:text-blue-600 transition">{stock.name}</span>
                               </div>
                            </td>
                            <td className="px-6 py-5 text-right font-black tabular-nums">{stock.price.toLocaleString()}</td>
                            <td className="px-6 py-5 text-right">
                               <div className={`flex items-center justify-end gap-1 font-bold ${stock.pct_change >= 0 ? "text-green-600" : "text-red-500"}`}>
                                  {stock.pct_change}% {stock.pct_change >= 0 ? "↑" : "↓"}
                               </div>
                            </td>
                            <td className="px-6 py-5 text-right font-bold tabular-nums text-gray-600">{stock.change}</td>
                            <td className="px-6 py-5 text-center">
                               <span className="text-[10px] font-black text-blue-600 px-3 py-1 bg-blue-50 rounded-full">Upgrade to Prime</span>
                            </td>
                            <td className="px-6 py-5 text-right font-bold text-gray-600 tabular-nums">{stock.mcap.toLocaleString()}</td>
                            <td className="px-6 py-5">
                               <div className={`flex items-center justify-end gap-1 font-bold ${stock["1w_ret"] >= 0 ? "text-green-600" : "text-red-500"}`}>
                                  {stock["1w_ret"]}% {stock["1w_ret"] >= 0 ? "↑" : "↓"}
                               </div>
                            </td>
                         </tr>
                       ))}
                    </tbody>
                  </table>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
