"use client";

import { useEffect, useState } from "react";
import {
  RadialBarChart,
  RadialBar,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { api } from "@/lib/api";

export default function FinancialDashboard() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const sessionId = localStorage.getItem("et_session_id");
        if (!sessionId) return;
        const res = await api.get(`/profile/${sessionId}`);
        setProfile(res.data);
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, []);

  if (loading)
    return (
      <div className="text-white p-8 animate-pulse text-center">
        Loading your Financial Health...
      </div>
    );
  if (!profile || !profile.financial_gaps) {
    return (
      <div className="bg-gray-900 border border-gray-800 p-8 rounded-2xl text-center">
        <h3 className="text-xl font-bold text-white mb-2">
          No Financial Data Yet
        </h3>
        <p className="text-gray-400">
          Chat with your ET Guide to unlock your financial health dashboard.
        </p>
      </div>
    );
  }

  const g = profile.financial_gaps.gaps || {};

  // Map to chart values: Fill percentage where 100 is fully covered
  const data = [
    {
      name: "Emergency",
      fill: "#3b82f6",
      val: Math.min(
        100,
        Math.round(
          ((g.emergency_fund?.have || 0) / (g.emergency_fund?.needed || 1)) *
            100,
        ),
      ),
    },
    {
      name: "Insurance",
      fill: "#10b981",
      val: Math.min(
        100,
        Math.round(
          ((g.life_insurance?.have || 0) / (g.life_insurance?.needed || 1)) *
            100,
        ),
      ),
    },
    {
      name: "Tax Saving",
      fill: "#f59e0b",
      val: g.tax_saving?.section_80c_gap === 0 ? 100 : 30,
    },
    { name: "Retirement", fill: "#8b5cf6", val: 50 }, // Approximation since we track SIP needed
  ];

  return (
    <div className="bg-gray-900 border border-white/5 rounded-3xl p-6 shadow-xl">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <span className="w-2 h-8 bg-[#E51937] rounded-full inline-block"></span>
        Your Financial Health Snapshot
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Emergency Fund */}
        <div className="bg-gray-800 rounded-2xl p-5 border border-white/5 shadow-inner">
          <h3 className="text-gray-400 font-medium mb-1">Emergency Fund</h3>
          <div className="flex items-end justify-between mb-4">
            <span className="text-2xl font-bold text-blue-400">
              {data[0].val}%{" "}
              <span className="text-sm font-normal text-gray-500">ready</span>
            </span>
          </div>
          <p className="text-sm text-gray-300 mb-4">
            {g.emergency_fund?.action}
          </p>
          <button className="w-full py-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 font-semibold rounded-lg transition-colors text-sm">
            Explore Liquid Funds
          </button>
        </div>

        {/* Life Insurance */}
        <div className="bg-gray-800 rounded-2xl p-5 border border-white/5 shadow-inner">
          <h3 className="text-gray-400 font-medium mb-1">Life Insurance</h3>
          <div className="flex items-end justify-between mb-4">
            <span
              className={`text-2xl font-bold ${data[1].val < 50 ? "text-red-400" : "text-emerald-400"}`}
            >
              {data[1].val}%{" "}
              <span className="text-sm font-normal text-gray-500">covered</span>
            </span>
          </div>
          <p className="text-sm text-gray-300 mb-4">
            {g.life_insurance?.action || "Adequately covered"}
          </p>
          <button className="w-full py-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-semibold rounded-lg transition-colors text-sm">
            {g.life_insurance?.et_product || "Compare Term Plans"}
          </button>
        </div>

        {/* Tax Saving */}
        <div className="bg-gray-800 rounded-2xl p-5 border border-white/5 shadow-inner">
          <h3 className="text-gray-400 font-medium mb-1">80C Tax Savings</h3>
          <div className="flex items-end justify-between mb-4">
            <span className="text-xl font-bold text-amber-400">
              ₹{g.tax_saving?.section_80c_gap?.toLocaleString() || 0}{" "}
              <span className="text-sm font-normal text-gray-500">
                remaining
              </span>
            </span>
          </div>
          <p className="text-sm text-gray-300 mb-4">
            Potential savings: ₹
            {g.tax_saving?.tax_saved_possible?.toLocaleString() || 0}
          </p>
          <button className="w-full py-2 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 font-semibold rounded-lg transition-colors text-sm">
            ELSS Screeners
          </button>
        </div>

        {/* Retirement */}
        <div className="bg-gray-800 rounded-2xl p-5 border border-white/5 shadow-inner">
          <h3 className="text-gray-400 font-medium mb-1">Retirement Goal</h3>
          <div className="flex items-end justify-between mb-4">
            <span className="text-xl font-bold text-purple-400">
              ₹{g.retirement?.monthly_sip_needed?.toLocaleString() || 0}{" "}
              <span className="text-sm font-normal text-gray-500">SIP/mo</span>
            </span>
          </div>
          <p className="text-sm text-gray-300 mb-4">
            Target corpus: ₹{g.retirement?.corpus_needed?.toLocaleString() || 0}
          </p>
          <button className="w-full py-2 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 font-semibold rounded-lg transition-colors text-sm">
            Start NPS / SIP
          </button>
        </div>
      </div>
    </div>
  );
}
