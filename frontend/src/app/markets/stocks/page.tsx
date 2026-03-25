"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowDownRight, Filter, Search } from "lucide-react";

export default function StocksPage() {
  const [stocks, setStocks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("gainers");

  useEffect(() => {
    const fetchStocks = async () => {
      setLoading(true);
      try {
        const { api } = await import("@/lib/api");
        const res = await api.get(`/markets/stocks?type=${filter}`);
        setStocks(res.data.stocks);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStocks();
  }, [filter]);

  return (
    <div className="p-8 max-w-6xl">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-black tracking-tight">Stocks</h1>
          <p className="text-gray-500 mt-1 font-medium italic">Live NSE/BSE Market Movers</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setFilter("gainers")}
            className={`px-6 py-2 rounded-full font-bold text-sm transition ${filter === 'gainers' ? 'bg-black text-white shadow-lg' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            Top Gainers
          </button>
          <button 
            onClick={() => setFilter("losers")}
            className={`px-6 py-2 rounded-full font-bold text-sm transition ${filter === 'losers' ? 'bg-black text-white shadow-lg' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            Top Losers
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
           <div className="w-8 h-8 border-4 border-gray-200 border-t-red-500 rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-6 py-4 font-bold text-gray-800">Company</th>
                <th className="px-6 py-4 font-bold text-gray-800 text-right">Price</th>
                <th className="px-6 py-4 font-bold text-gray-800 text-right">Change</th>
                <th className="px-6 py-4 font-bold text-gray-800 text-right">% Change</th>
                <th className="px-6 py-4 font-bold text-gray-800 text-right">Volume</th>
                <th className="px-6 py-4 font-bold text-gray-800"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {stocks?.map((stock, i) => {
                const isUp = parseFloat(stock.change_percentage) >= 0;
                return (
                  <tr key={i} className="hover:bg-gray-50 transition cursor-pointer group">
                    <td className="px-6 py-5">
                      <div className="font-extrabold text-black group-hover:text-red-500 transition">{stock.ticker}</div>
                    </td>
                    <td className="px-6 py-5 text-right font-bold text-black">
                      ₹{parseFloat(stock.price).toLocaleString('en-IN')}
                    </td>
                    <td className={`px-6 py-5 text-right font-bold ${isUp ? 'text-green-600' : 'text-red-600'}`}>
                      {stock.change_amount}
                    </td>
                    <td className={`px-6 py-5 text-right font-bold ${isUp ? 'text-green-600' : 'text-red-600'}`}>
                      <div className="flex items-center justify-end gap-1">
                        {isUp ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                        {stock.change_percentage}
                      </div>
                    </td>
                    <td className="px-6 py-5 text-right text-gray-500 font-medium">
                      {parseInt(stock.volume).toLocaleString('en-IN')}
                    </td>
                    <td className="px-6 py-5 text-right">
                      <Link 
                        href={`/markets/stocks/${stock.ticker}`}
                        className="text-red-500 font-bold text-xs bg-red-50 px-3 py-1 rounded-full hover:bg-black hover:text-white transition"
                      >
                        View Details
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
