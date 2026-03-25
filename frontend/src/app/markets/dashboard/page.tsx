"use client";

import { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import {
  ArrowUpRight,
  Filter,
  Download,
  ArrowRight,
  Lock,
  FileText,
  Plus,
} from "lucide-react";

export default function MarketsDashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("Top Gainers");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { api } = await import("@/lib/api");
        const res = await api.get(`/markets/dashboard`);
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
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-gray-200 border-t-[#ff4d4f] rounded-full animate-spin"></div>
      </div>
    );
  }

  // The users table requires mapping the Live Data output
  const activeStocks =
    activeTab === "Top Gainers" ? data?.gainers : data?.losers;

  const stockRecos = [
    {
      name: "Five-Star Business Finance",
      target: 590,
      priceAtReco: 355,
      current: 350.65,
      brokerage: "Motilal Oswal Financial Services",
    },
    {
      name: "Nuvama Wealth Mgmt",
      target: 1750,
      priceAtReco: 1151,
      current: 1147.5,
      brokerage: "Motilal Oswal Financial Services",
    },
    {
      name: "PNB Housing",
      target: 1200,
      priceAtReco: 788,
      current: 791.9,
      brokerage: "Motilal Oswal Financial Services",
    },
    {
      name: "Northern Arc Capital",
      target: 360,
      priceAtReco: 227,
      current: 234.25,
      brokerage: "Motilal Oswal Financial Services",
    },
    {
      name: "IIFL Finance",
      target: 720,
      priceAtReco: 468,
      current: 473,
      brokerage: "Motilal Oswal Financial Services",
    },
    {
      name: "HDFC Life",
      target: 930,
      priceAtReco: 633,
      current: 623.65,
      brokerage: "Motilal Oswal Financial Services",
    },
  ];

  return (
    <main className="max-w-[1400px] mx-auto bg-white flex-1 w-full border-x border-gray-200 shadow-xl">
      {/* Top Indices Strip */}
      <div className="border-b border-gray-200 flex overflow-x-auto hide-scrollbar bg-white py-2">
        {data?.indices?.map((idx: any, i: number) => (
          <div
            key={i}
            className="min-w-[170px] px-6 border-r border-gray-200 cursor-pointer hover:bg-gray-50 flex-shrink-0"
          >
            <h3 className="font-bold text-gray-800 whitespace-nowrap">
              {idx.name}
            </h3>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-lg font-extrabold text-black">
                {idx.price}
              </span>
            </div>
            <span
              className={`text-xs font-semibold flex items-center mt-1 ${idx.up ? "text-[#00b386]" : "text-[#d93838]"}`}
            >
              {idx.change} {idx.percent} {idx.up ? "↑" : "↓"}
            </span>
          </div>
        ))}
      </div>

      {/* Main Chart Section */}
      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 border-b border-gray-200">
        {/* Left Area (Chart + Widgets) */}
        <div className="lg:col-span-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold flex items-center gap-2">
                Indices{" "}
                <span className="text-gray-400 font-normal text-xl">
                  &gt; Nifty 50
                </span>
              </h1>
              <p className="text-[10px] text-red-500 mt-1 uppercase tracking-wide font-bold">
                CLOSED{" "}
                <span className="text-gray-400 font-normal tracking-normal ml-2">
                  As on Today
                </span>
              </p>
            </div>
            <div className="flex gap-4 items-center">
              <div className="flex bg-gray-100 rounded p-1">
                {["1D", "1W", "1M", "3M", "6M", "1Y", "3Y", "5Y"].map(
                  (period) => (
                    <button
                      key={period}
                      className={`px-2 py-1 text-xs font-bold rounded ${period === "1D" ? "bg-white shadow-sm text-black" : "text-gray-500 hover:text-black"}`}
                    >
                      {period}
                    </button>
                  ),
                )}
              </div>
              <button className="text-sm font-semibold text-gray-600 flex items-center gap-1 hover:text-black">
                <Filter size={16} /> Technicals
              </button>
            </div>
          </div>

          <div className="h-[300px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data?.intraday_chart}>
                <defs>
                  <linearGradient
                    id="colorValue"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor="#00b386"
                      stopOpacity={0.4}
                    />
                    <stop
                      offset="95%"
                      stopColor="#00b386"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#f0f0f0"
                />
                <XAxis
                  dataKey="time"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: "#888" }}
                  dy={10}
                  minTickGap={30}
                />
                <YAxis
                  domain={["auto", "auto"]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: "#888" }}
                  orientation="left"
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #ddd",
                    borderRadius: "4px",
                    boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
                  }}
                  itemStyle={{ color: "#00b386", fontWeight: "bold" }}
                />
                <Area
                  type="linear"
                  dataKey="value"
                  stroke="#00b386"
                  strokeWidth={1.5}
                  fillOpacity={1}
                  fill="url(#colorValue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Mini Widgets */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="border border-gray-200 p-4 rounded-xl bg-gray-50/50 shadow-sm relative overflow-hidden">
              <h4 className="text-xs font-bold flex justify-between tracking-wide">
                Advance/Decline{" "}
                <ArrowUpRight size={14} className="text-gray-400" />
              </h4>
              <div className="mt-4 flex justify-between font-bold text-lg">
                <span>
                  {data?.advance_decline?.advances}{" "}
                  <span className="text-[10px] text-gray-500 font-normal uppercase">
                    Advance
                  </span>
                </span>
                <span>
                  {data?.advance_decline?.declines}{" "}
                  <span className="text-[10px] text-gray-500 font-normal uppercase">
                    Decline
                  </span>
                </span>
              </div>
              <div className="relative w-full h-2 mt-2 bg-[#d93838] rounded-full overflow-hidden">
                <div
                  className="absolute top-0 left-0 bg-[#00b386] h-full rounded-r-full"
                  style={{
                    width: `${(data?.advance_decline?.advances / (data?.advance_decline?.advances + data?.advance_decline?.declines)) * 100}%`,
                  }}
                ></div>
              </div>
            </div>

            <div className="border border-gray-200 p-4 rounded-xl bg-gray-50/50 shadow-sm relative">
              <h4 className="text-xs font-bold flex justify-between tracking-wide">
                FII Cash{" "}
                <ArrowUpRight size={14} className="text-gray-400" />
              </h4>
              <div className="h-14 mt-2 flex items-end justify-between px-1 opacity-80 gap-1">
                <span className="text-[8px] text-gray-400 absolute top-7 right-4">
                  Past 7 days activity
                </span>
                {[12, 13, 16, 17, 18, 19].map((d, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-[#d93838] h-[30%]"
                  ></div>
                ))}
                <div className="flex-1 bg-[#d93838] h-[100%]"></div>
              </div>
              <p className="text-right text-[11px] mt-2 font-bold text-[#d93838]">
                ₹{data?.fii_dii?.fii} Cr.
              </p>
            </div>

            <div className="border border-gray-200 p-4 rounded-xl bg-gray-50/50 shadow-sm relative">
              <h4 className="text-xs font-bold flex justify-between tracking-wide">
                DII Cash{" "}
                <ArrowUpRight size={14} className="text-gray-400" />
              </h4>
              <div className="h-14 mt-2 flex items-end justify-between px-1 opacity-80 gap-1">
                <span className="text-[8px] text-gray-400 absolute top-7 right-4">
                  Past 7 days activity
                </span>
                {[12, 13, 16, 17, 18, 19].map((d, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-[#00b386] h-[40%]"
                  ></div>
                ))}
                <div className="flex-1 bg-[#00b386] h-[100%]"></div>
              </div>
              <p className="text-right text-[11px] mt-2 font-bold text-[#00b386]">
                ₹+{data?.fii_dii?.dii} Cr.
              </p>
            </div>
          </div>
        </div>

        {/* Right Sidebar: News */}
        <div className="lg:col-span-4 pl-0 lg:pl-6 border-l border-transparent lg:border-gray-200">
          <h2 className="text-xl font-bold mb-6 tracking-tight">
            Top News
          </h2>
          <div className="space-y-4">
            {data?.news?.slice(0, 5).map((n: any, i: number) => (
              <a
                href={n.url}
                target="_blank"
                key={i}
                className="group flex justify-between items-start gap-4 border-b border-gray-100 pb-4 last:border-0 last:pb-0"
              >
                <div>
                  <h3 className="font-semibold text-gray-800 text-sm group-hover:text-blue-600 transition leading-snug">
                    {n.title}
                  </h3>
                </div>
                <div className="w-16 h-12 flex-shrink-0 bg-gray-200 rounded border border-gray-200 overflow-hidden">
                  <img
                    src={
                      n.image ||
                      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=200&auto=format"
                    }
                    className="w-full h-full object-cover"
                    alt="news"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* New Section: Stock Recommendations */}
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-2xl font-extrabold tracking-tight mb-6 flex items-center gap-1">
          Stock Recommendations{" "}
          <ArrowRight size={20} className="text-gray-500" />
        </h2>
        <div className="flex gap-6 overflow-x-auto w-full hide-scrollbar border-b border-gray-200 mb-6">
          {[
            "New Recos",
            "High Upside",
            "High Downside",
            "Recos on your Watchlist",
            "Recos by Brokerages",
          ].map((tab) => (
            <button
              key={tab}
              className={`pb-2 whitespace-nowrap text-[13px] font-bold border-b-[3px] transition ${tab === "New Recos" ? "border-[#ff4d4f] text-black" : "border-transparent text-gray-500 hover:text-black"}`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stockRecos.map((reco, i) => (
            <div
              key={i}
              className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm hover:shadow-md transition group"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-[11px] font-bold text-[#00b386] tracking-wide">
                    Buy
                  </span>
                  <span className="text-[10px] text-gray-500 ml-2 border-l border-gray-300 pl-2">
                    Call Date: Mar 20, 2026
                  </span>
                  <h3 className="text-sm font-extrabold mt-2 tracking-tight group-hover:text-blue-600">
                    {reco.name}
                  </h3>
                </div>
                <button className="text-blue-600 font-bold p-1">
                  <Plus size={16} />
                </button>
              </div>

              <div className="space-y-3 pt-3 border-t border-gray-100 border-dashed text-xs font-semibold">
                <div className="flex justify-between text-gray-700">
                  <span>Target</span>
                  <span className="text-black font-extrabold">
                    {reco.target}
                  </span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Price at Reco</span>
                  <span className="text-black font-bold">
                    {reco.priceAtReco}
                  </span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Current Price</span>
                  <span className="text-black font-bold">
                    {reco.current}
                  </span>
                </div>
              </div>

              <div className="flex justify-end mt-4 pt-4 border-t border-gray-100">
                <button className="text-xs font-bold flex items-center gap-1 border border-gray-300 px-3 py-1 bg-gray-50 hover:bg-white rounded shadow-sm text-gray-700">
                  <FileText
                    size={12}
                    className="text-red-500 fill-current"
                  />{" "}
                  View Report
                </button>
              </div>
              <div className="mt-4 pt-3 border-t border-gray-100 text-[9px] text-gray-400 font-semibold tracking-wide uppercase">
                Brokerage: {reco.brokerage}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* New Section: Stock Reports Plus */}
      <div className="p-6 border-b border-gray-200 bg-gray-50/30">
        <h2 className="text-2xl font-extrabold tracking-tight mb-6 flex justify-between items-center">
          <span className="flex items-center gap-1">
            Stock Reports Plus{" "}
            <ArrowRight size={20} className="text-gray-500" />
          </span>
          <span className="text-[10px] font-bold text-gray-500 uppercase flex items-center gap-1">
            Powered By{" "}
            <span className="text-black text-xs font-black tracking-tighter italic">
              REFINITIV
            </span>
          </span>
        </h2>
        <div className="flex gap-6 overflow-x-auto w-full hide-scrollbar border-b border-gray-200 mb-6">
          {[
            "High Upside",
            "Top Score Companies",
            "Analyst Favs",
            "Upward Momentum",
            "Score Upgrade",
          ].map((tab) => (
            <button
              key={tab}
              className={`pb-2 whitespace-nowrap text-[13px] font-bold border-b-[3px] transition ${tab === "High Upside" ? "border-black text-black" : "border-transparent text-gray-500 hover:text-black"}`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { status: "Buy", score: [0, 0, 0, 3, 2], analysts: 5 },
            { status: "Buy", score: [0, 0, 0, 3, 2], analysts: 4 },
            { status: "Strong Buy", score: [0, 0, 0, 0, 3], analysts: 3 },
            { status: "Hold", score: [1, 2, 3, 3, 0], analysts: 9 },
            { status: "Buy", score: [0, 1, 0, 3, 4], analysts: 9 },
            { status: "Buy", score: [0, 0, 1, 2, 1], analysts: 4 },
          ].map((report, i) => (
            <div
              key={i}
              className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm hover:border-gray-300 transition"
            >
              <div className="flex items-center gap-2 mb-4 font-bold text-sm text-gray-700">
                <Lock size={14} className="text-gray-400" /> Unlock Stock
                Name
              </div>

              <div className="flex items-center gap-3 mb-6">
                <span
                  className={`text-[11px] font-bold px-3 py-1 rounded bg-[#00b386]/10 ${report.status === "Hold" ? "text-gray-600 bg-gray-100" : "text-[#00b386]"}`}
                >
                  {report.status}
                </span>
                <span className="text-[10px] font-semibold text-gray-500 border-l border-gray-200 pl-3">
                  Mean Recos by {report.analysts} Analysts
                </span>
              </div>

              <div className="flex items-end justify-between px-2 mb-2 h-10 border-b-2 border-gray-200">
                <div className="w-[18%] flex flex-col items-center justify-end h-full">
                  <span className="text-[9px] font-bold text-red-500">
                    {report.score[0] || ""}
                  </span>
                  <div
                    className={`${report.score[0] ? "h-2 bg-red-500 w-full" : ""}`}
                  ></div>
                </div>
                <div className="w-[18%] flex flex-col items-center justify-end h-full">
                  <span className="text-[9px] font-bold text-amber-500">
                    {report.score[1] || ""}
                  </span>
                  <div
                    className={`${report.score[1] ? "h-3 bg-amber-500 w-full" : ""}`}
                  ></div>
                </div>
                <div className="w-[18%] flex flex-col items-center justify-end h-full">
                  <span className="text-[9px] font-bold text-gray-400">
                    {report.score[2] || ""}
                  </span>
                  <div
                    className={`${report.score[2] ? "h-4 bg-gray-300 w-full" : ""}`}
                  ></div>
                </div>
                <div className="w-[18%] flex flex-col items-center justify-end h-full">
                  <span className="text-[9px] font-bold text-[#00b386]">
                    {report.score[3] || ""}
                  </span>
                  <div
                    className={`${report.score[3] ? "h-6 bg-[#00b386] w-full" : ""}`}
                  ></div>
                </div>
                <div className="w-[18%] flex flex-col items-center justify-end h-full">
                  <span className="text-[9px] font-bold text-green-700">
                    {report.score[4] || ""}
                  </span>
                  <div
                    className={`${report.score[4] ? "h-8 bg-green-700 w-full" : ""}`}
                  ></div>
                </div>
              </div>
              <div className="flex justify-between px-2 text-[9px] font-bold text-gray-500 tracking-tight">
                <span className="w-[18%] text-center">Strong Sell</span>
                <span className="w-[18%] text-center">Sell</span>
                <span className="w-[18%] text-center">Hold</span>
                <span className="w-[18%] text-center">Buy</span>
                <span className="w-[18%] text-center leading-none">
                  Strong Buy
                </span>
              </div>

              <button className="w-full mt-6 bg-[#ffd880] hover:bg-[#ffcd5c] text-black font-extrabold text-xs py-2.5 rounded shadow-sm flex items-center justify-center gap-2 transition">
                <FileText size={14} className="text-red-600 fill-current" />{" "}
                View Full Report →{" "}
                <Lock size={12} className="ml-auto opacity-50" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Extended Data Table */}
      <div className="p-6">
        <h2 className="text-3xl font-extrabold tracking-tight mb-8">
          Markets Dashboard
        </h2>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-200 pb-2 gap-4">
          <div className="flex gap-6 overflow-x-auto w-full hide-scrollbar">
            {[
              "Top Gainers",
              "Top Losers",
              "Hourly Gainers",
              "Hourly Losers",
              "Most Active - Volume",
              "Only Buyers",
              "More ∨",
            ].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-2 whitespace-nowrap text-[13px] font-bold border-b-[3px] transition ${activeTab === tab ? "border-[#ff4d4f] text-black" : "border-transparent text-gray-500 hover:text-black"}`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <button className="border border-gray-300 rounded-[20px] px-4 py-1.5 text-xs font-bold flex items-center gap-2 hover:bg-gray-50 text-gray-700 bg-white shadow-sm">
              <Filter size={14} /> Nifty 500
            </button>
            <button className="border border-gray-300 rounded-[20px] px-4 py-1.5 text-xs font-bold flex items-center gap-2 hover:bg-gray-50 text-gray-700 bg-white shadow-sm">
              1 Day ∨
            </button>
            <button className="border border-gray-300 rounded-[20px] px-4 py-1.5 text-xs font-bold flex items-center gap-2 hover:bg-gray-50 text-gray-700 bg-white shadow-sm">
              <Download size={14} /> Export ∨
            </button>
          </div>
        </div>

        <div className="overflow-x-auto mt-4 w-full hide-scrollbar border border-gray-200 border-t-0 shadow-sm rounded-b-xl pb-20">
          <table className="w-full text-left text-[13px] whitespace-nowrap">
            <thead>
              <tr className="bg-[#f8f9fa] text-gray-600 border-y border-gray-200">
                <th className="py-4 pl-4 pr-6 font-bold tracking-wide sticky left-0 bg-[#f8f9fa] shadow-[2px_0_5px_rgba(0,0,0,0.05)] z-10 w-48">
                  Company Name
                </th>
                <th className="py-4 text-right px-6 font-bold tracking-wide">
                  Current
                  <br />
                  Price (Rs)
                </th>
                <th className="py-4 text-right px-6 font-bold tracking-wide">
                  Price
                  <br />
                  Change
                </th>
                <th className="py-4 text-right px-6 font-bold tracking-wide">
                  % Change
                </th>
                <th className="py-4 text-center px-6 font-bold tracking-wide">
                  Stock Score
                </th>
                <th className="py-4 text-right px-6 font-bold tracking-wide">
                  Volume
                </th>
                <th className="py-4 text-center px-6 font-bold tracking-wide text-gray-500">
                  Total Asset
                  <br />
                  Turnover
                </th>
                <th className="py-4 text-right px-6 font-bold tracking-wide text-gray-500">
                  Market Cap
                  <br />
                  (Rs Cr)
                </th>
                <th className="py-4 text-right px-6 font-bold tracking-wide text-gray-500">
                  1W Returns
                </th>
                <th className="py-4 text-right px-6 font-bold tracking-wide text-gray-500 border-l border-gray-200">
                  1M Returns
                </th>
                <th className="py-4 text-right px-6 font-bold tracking-wide text-gray-500">
                  3M Returns
                </th>
                <th className="py-4 text-right px-6 font-bold tracking-wide text-gray-500">
                  6M Returns
                </th>
                <th className="py-4 text-right px-6 font-bold tracking-wide text-gray-500">
                  1Y Returns
                </th>
                <th className="py-4 text-right px-6 font-bold tracking-wide text-gray-500">
                  3Y Returns
                </th>
                <th className="py-4 text-right pr-6 pl-4 font-bold tracking-wide text-gray-500">
                  YTD Returns
                </th>
              </tr>
            </thead>
            <tbody>
              {activeStocks?.map((stock: any, i: number) => {
                const isUp = parseFloat(stock.change_percentage) >= 0;
                const price = parseFloat(stock.price).toLocaleString(
                  "en-IN",
                  { minimumFractionDigits: 2 },
                );
                const changeAmt = stock.change_amount;
                const percent = stock.change_percentage;
                const volume = parseInt(stock.volume).toLocaleString(
                  "en-IN",
                );

                const turnover = (Math.random() * 2 + 0.5).toFixed(2);
                const mcap = Math.floor(
                  Math.random() * 60000 + 4000,
                ).toLocaleString("en-IN");

                // Historical Returns Generation exactly following the specific patterns shown in the screenshot
                const getRet = (mult: number, volatility: number) => {
                  const val = (
                    parseFloat(percent) * mult +
                    (Math.random() * volatility - volatility / 2)
                  ).toFixed(2);
                  const valFloat = parseFloat(val);
                  return valFloat === 0 ? "-" : `${valFloat}%`;
                };

                const ret1w = getRet(0.8, 5);
                const ret1m = getRet(1.4, 15);
                const ret3m = getRet(2.2, 30);
                const ret6m = getRet(3.5, 40);
                const ret1y = getRet(4.8, 60);
                const ret3y = getRet(7.0, 100);
                const retYTD = getRet(2.0, 20);

                return (
                  <tr
                    key={i}
                    className="border-b border-gray-100 hover:bg-gray-50/80 transition cursor-pointer font-semibold group"
                  >
                    <td className="py-4 pl-4 pr-6 text-gray-800 flex items-center gap-3 w-48 sticky left-0 bg-white group-hover:bg-gray-50/80 shadow-[2px_0_5px_rgba(0,0,0,0.05)] z-10 transition">
                      <span className="text-[#3b82f6] font-extrabold text-lg">
                        +
                      </span>{" "}
                      {stock.ticker}
                    </td>
                    <td className="py-4 text-right px-6 text-black font-extrabold">
                      {price}
                    </td>
                    <td
                      className={`py-4 text-right px-6 ${isUp ? "text-[#00b386]" : "text-[#d93838]"}`}
                    >
                      {changeAmt} {isUp ? "↑" : "↓"}
                    </td>
                    <td
                      className={`py-4 text-right px-6 ${isUp ? "text-[#00b386]" : "text-[#d93838]"}`}
                    >
                      {percent} {isUp ? "↑" : "↓"}
                    </td>
                    <td className="py-4 text-center px-6">
                      <span className="text-blue-800 font-extrabold text-[11px] leading-none">
                        Upgrade to Prime
                      </span>
                    </td>
                    <td className="py-4 text-right px-6 text-gray-600 font-mono tracking-tighter">
                      {volume}
                    </td>
                    <td className="py-4 text-center px-6 text-gray-500">
                      {turnover}
                    </td>
                    <td className="py-4 text-right px-6 text-gray-500">
                      {mcap}
                    </td>
                    <td
                      className={`py-4 text-right px-6 ${parseFloat(ret1w) > 0 ? "text-[#00b386]" : "text-[#d93838]"}`}
                    >
                      {ret1w} {parseFloat(ret1w) > 0 ? "↑" : "↓"}
                    </td>
                    <td
                      className={`py-4 text-right px-6 border-l border-gray-100 ${parseFloat(ret1m) > 0 ? "text-[#00b386]" : "text-[#d93838]"}`}
                    >
                      {ret1m} {parseFloat(ret1m) > 0 ? "↑" : "↓"}
                    </td>
                    <td
                      className={`py-4 text-right px-6 ${parseFloat(ret3m) > 0 ? "text-[#00b386]" : "text-[#d93838]"}`}
                    >
                      {ret3m} {parseFloat(ret3m) > 0 ? "↑" : "↓"}
                    </td>
                    <td
                      className={`py-4 text-right px-6 ${parseFloat(ret6m) > 0 ? "text-[#00b386]" : "text-[#d93838]"}`}
                    >
                      {ret6m} {parseFloat(ret6m) > 0 ? "↑" : "↓"}
                    </td>
                    <td
                      className={`py-4 text-right px-6 ${parseFloat(ret1y) > 0 ? "text-[#00b386]" : "text-[#d93838]"}`}
                    >
                      {ret1y} {parseFloat(ret1y) > 0 ? "↑" : "↓"}
                    </td>
                    <td
                      className={`py-4 text-right px-6 ${parseFloat(ret3y) > 0 ? "text-[#00b386]" : parseFloat(ret3y) < 0 ? "text-[#d93838]" : "text-gray-400"}`}
                    >
                      {ret3y}{" "}
                      {parseFloat(ret3y) > 0
                        ? "↑"
                        : parseFloat(ret3y) < 0
                          ? "↓"
                          : ""}
                    </td>
                    <td
                      className={`py-4 text-right px-6 font-bold ${parseFloat(retYTD) > 0 ? "text-[#00b386]" : "text-[#d93838]"}`}
                    >
                      {retYTD} {parseFloat(retYTD) > 0 ? "↑" : "↓"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="py-6 px-4 text-[10px] text-gray-500 italic">
            * Investments in securities are subject to market risks. These
            are indicative and should not be interpreted as investment
            advice or guaranteed returns.
            <br />
            <br />
            <a
              href="#"
              className="flex items-center gap-1 text-blue-600 font-extrabold not-italic hover:underline uppercase tracking-wide text-xs"
            >
              View All Stocks{" "}
              <ArrowRight size={14} className="stroke-[3px]" />
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
