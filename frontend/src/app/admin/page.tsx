"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Users, Target, MousePointerClick, IndianRupee } from "lucide-react";

export default function AdminDashboard() {
  const [metrics, setMetrics] = useState<any>(null);

  useEffect(() => {
    const fetchMetrics = async () => {
      const res = await api.get("/admin/metrics").catch(() => null);
      if (res?.data) setMetrics(res.data);
    };
    fetchMetrics();
    const interval = setInterval(fetchMetrics, 5000);
    return () => clearInterval(interval);
  }, []);

  if (!metrics)
    return (
      <div className="min-h-screen text-white p-12 text-center mt-20 font-bold text-2xl animate-pulse">
        Loading Live Metrics...
      </div>
    );

  const COLORS = [
    "#10b981",
    "#3b82f6",
    "#f59e0b",
    "#8b5cf6",
    "#ef4444",
    "#ec4899",
    "#06b6d4",
  ];

  return (
    <div className="min-h-screen p-8 max-w-7xl mx-auto space-y-8 mt-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-white uppercase tracking-tight">
          ET AI Concierge —{" "}
          <span className="text-[#E51937]">Impact Dashboard</span>
        </h1>
        <span className="text-emerald-400 text-sm font-bold flex items-center gap-2 bg-emerald-900/40 px-3 py-1.5 rounded-full border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
          <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse inline-block"></span>
          LIVE PRODUCTION DATA
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gray-900/80 border border-gray-800 p-6 rounded-2xl shadow-xl hover:border-blue-500/30 transition-colors group">
          <div className="flex items-center gap-3 mb-2 text-gray-400 group-hover:text-blue-400 transition-colors">
            <Users size={20} /> Total Users Profiled
          </div>
          <div className="text-4xl font-bold text-white mb-1">
            {metrics.profiles_complete}
          </div>
          <p className="text-sm text-gray-500 font-medium">
            {metrics.total_users} total system visitors
          </p>
        </div>

        <div className="bg-gray-900/80 border border-gray-800 p-6 rounded-2xl shadow-xl hover:border-emerald-500/30 transition-colors group">
          <div className="flex items-center gap-3 mb-2 text-gray-400 group-hover:text-emerald-400 transition-colors">
            <Target size={20} /> Avg Products Discovered
          </div>
          <div className="text-4xl font-bold text-emerald-400 mb-1">
            {metrics.avg_products_recommended}
          </div>
          <p className="text-sm text-gray-500 font-medium">
            Up from <span className="text-gray-300">1.0</span> baseline rate
          </p>
        </div>

        <div className="bg-gray-900/80 border border-gray-800 p-6 rounded-2xl shadow-xl hover:border-purple-500/30 transition-colors group">
          <div className="flex items-center gap-3 mb-2 text-gray-400 group-hover:text-purple-400 transition-colors">
            <MousePointerClick size={20} /> Offer Click Rate
          </div>
          <div className="text-4xl font-bold text-purple-400 mb-1">
            {metrics.offer_click_rate}%
          </div>
          <p className="text-sm text-gray-500 font-medium">
            From {metrics.total_offers_shown} generated offers
          </p>
        </div>

        <div className="bg-gradient-to-br from-emerald-900/40 to-gray-900/80 border border-emerald-500/30 p-6 rounded-2xl shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
          <div className="flex items-center gap-3 mb-2 text-emerald-400">
            <IndianRupee size={20} /> Est. Revenue Impact
          </div>
          <div className="text-4xl font-bold text-emerald-400 mb-1">
            ₹{metrics.estimated_revenue_impact.toLocaleString()}
          </div>
          <p className="text-sm text-emerald-500/70 font-medium">
            Assuming 5% overall conversion
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-gray-900/80 border border-gray-800 p-6 rounded-2xl shadow-xl h-[400px]">
          <h3 className="text-lg font-bold text-white mb-6">
            User Types Profiled
          </h3>
          <ResponsiveContainer width="100%" height="85%">
            <BarChart
              data={metrics.user_type_breakdown}
              margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#2a2a2a"
                vertical={false}
              />
              <XAxis
                dataKey="name"
                stroke="#888"
                tickLine={false}
                axisLine={false}
              />
              <YAxis stroke="#888" tickLine={false} axisLine={false} />
              <Tooltip
                cursor={{ fill: "#2a2a2a" }}
                contentStyle={{
                  backgroundColor: "#111",
                  borderColor: "#333",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]}>
                {metrics.user_type_breakdown.map(
                  (entry: any, index: number) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ),
                )}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-gray-900/80 border border-gray-800 p-6 rounded-2xl shadow-xl h-[400px]">
          <h3 className="text-lg font-bold text-white mb-6">
            ET Product Recommendations
          </h3>
          <ResponsiveContainer width="100%" height="85%">
            <PieChart>
              <Pie
                data={metrics.product_recommendations}
                cx="50%"
                cy="45%"
                innerRadius={70}
                outerRadius={110}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {metrics.product_recommendations.map(
                  (entry: any, index: number) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ),
                )}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#111",
                  borderColor: "#333",
                  borderRadius: "8px",
                  color: "#fff",
                }}
                itemStyle={{ color: "#fff" }}
              />
              <Legend
                verticalAlign="bottom"
                height={36}
                wrapperStyle={{ fontSize: "12px", color: "#888" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
