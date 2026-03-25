"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Info, Plus } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function IpoHubDashboard() {
  const [ipoData, setIpoData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { api } = await import("@/lib/api");
        const res = await api.get(`/data/ipo/dashboard`);
        setIpoData(res.data);
      } catch (err) {
        console.error("IPO Hub Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-gray-800 border-t-sky-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  const upcomingIPOs = ipoData?.upcoming || [];
  const gainers = ipoData?.gainers || [];
  const losers = ipoData?.losers || [];

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <Navbar userType={"investor"} />

      <main className="max-w-[1400px] mx-auto p-6 lg:p-10">
        
        <div className="flex justify-between items-center mb-10 border-b border-gray-800 pb-6">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight">IPO Hub</h1>
            <p className="text-gray-400 mt-2">Primary Markets • Grey Market Premiums • Upcoming Listings</p>
          </div>
          <button className="bg-sky-600 hover:bg-sky-500 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 font-bold transition">
             Subscribe Alerts <Plus size={18}/>
          </button>
        </div>

        {/* Section: Upcoming & Active IPOs */}
        <section className="mb-14">
           <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 border-l-4 border-sky-500 pl-3">
             Upcoming & Active IPOs
           </h2>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {upcomingIPOs.length > 0 ? (
               upcomingIPOs.map((ipo: any, i: number) => (
                 <div key={i} className="bg-[#111] border border-gray-800 rounded-xl p-6 hover:border-gray-600 transition group relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-24 h-24 bg-sky-500/10 blur-2xl rounded-bl-full group-hover:scale-150 transition"></div>
                   
                   <div className="flex justify-between items-start mb-4">
                     <div>
                       <h3 className="text-xl font-bold text-gray-100">{ipo.name}</h3>
                       <span className="text-xs font-semibold uppercase tracking-wider text-sky-400 bg-sky-500/10 px-2 py-1 rounded inline-block mt-2">
                         {ipo.type || "Mainboard"}
                       </span>
                     </div>
                     <span className="text-gray-500 hover:text-white cursor-pointer"><Info size={20}/></span>
                   </div>
                   
                   <div className="space-y-3 mt-6">
                     <div className="flex justify-between border-b border-gray-800 pb-2">
                       <span className="text-gray-400 text-sm">Open Date</span>
                       <span className="font-semibold text-gray-200">{ipo.date}</span>
                     </div>
                     <div className="flex justify-between border-b border-gray-800 pb-2">
                       <span className="text-gray-400 text-sm">Issue Size</span>
                       <span className="font-semibold text-gray-200">{ipo.size || "TBA"}</span>
                     </div>
                     <div className="flex justify-between pb-1">
                       <span className="text-gray-400 text-sm">Price Band</span>
                       <span className="font-bold text-emerald-400">{ipo.price}</span>
                     </div>
                   </div>

                   <button className="w-full mt-6 bg-gray-800 hover:bg-gray-700 text-white font-bold py-3 rounded flex justify-center items-center gap-2 transition">
                     View Details <ArrowRight size={16}/>
                   </button>
                 </div>
               ))
             ) : (
               <div className="col-span-full border border-gray-800 rounded-xl p-8 text-center text-gray-500">
                  <p>No upcoming IPOs found at the moment.</p>
               </div>
             )}
           </div>
        </section>

        {/* Section: Recent Listings Performance */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Top Gainers */}
          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 border-l-4 border-emerald-500 pl-3">
              Listing Gainers
            </h2>
            <div className="bg-[#111] border border-gray-800 rounded-xl overflow-hidden">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-gray-900 border-b border-gray-800">
                  <tr>
                    <th className="py-4 pl-6 text-gray-400 font-semibold">Company</th>
                    <th className="py-4 text-right pr-6 text-gray-400 font-semibold">Listing Premium</th>
                  </tr>
                </thead>
                <tbody>
                  {gainers.map((gainer: any, i: number) => (
                    <tr key={i} className="border-b border-gray-800/50 hover:bg-gray-800/50">
                      <td className="py-4 pl-6 font-bold text-gray-200">{gainer.name}</td>
                      <td className="py-4 text-right pr-6 font-mono text-emerald-400 font-bold">{gainer.premium}</td>
                    </tr>
                  ))}
                  {gainers.length === 0 && (
                    <tr><td colSpan={2} className="py-6 text-center text-gray-500">No data available</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {/* Top Losers */}
          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 border-l-4 border-red-500 pl-3">
              Listing Losers
            </h2>
            <div className="bg-[#111] border border-gray-800 rounded-xl overflow-hidden">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-gray-900 border-b border-gray-800">
                  <tr>
                    <th className="py-4 pl-6 text-gray-400 font-semibold">Company</th>
                    <th className="py-4 text-right pr-6 text-gray-400 font-semibold">Listing Deficit</th>
                  </tr>
                </thead>
                <tbody>
                  {losers.map((loser: any, i: number) => (
                    <tr key={i} className="border-b border-gray-800/50 hover:bg-gray-800/50">
                      <td className="py-4 pl-6 font-bold text-gray-200">{loser.name}</td>
                      <td className="py-4 text-right pr-6 font-mono text-red-400 font-bold">{loser.premium}</td>
                    </tr>
                  ))}
                  {losers.length === 0 && (
                    <tr><td colSpan={2} className="py-6 text-center text-gray-500">No data available</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}
