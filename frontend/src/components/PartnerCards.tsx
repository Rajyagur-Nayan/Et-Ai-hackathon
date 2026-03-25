"use client";

import { useState } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";

type Partner = {
  rank: number;
  provider: string;
  plan: string;
  rate_or_premium: string;
  fit_score: number;
  reason: string;
  features: string[];
  url: string;
  cta: string;
};

export default function PartnerCards({ partners }: { partners: Partner[] }) {
  if (!partners || partners.length === 0) return null;

  return (
    <div className="mt-8 space-y-6">
      <h3 className="text-xl font-bold text-white flex items-center gap-2">
        <span className="w-1.5 h-6 bg-emerald-500 rounded-full inline-block"></span>
        Top Matches for Your Profile
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {partners.map((p, i) => (
          <div
            key={i}
            className={`relative bg-gray-900 border ${p.rank === 1 ? "border-emerald-500 shadow-emerald-900/20 shadow-xl" : "border-gray-800"} rounded-2xl p-6 flex flex-col`}
          >
            {p.rank === 1 && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
                ★ Best Match for You
              </div>
            )}

            <div className="mb-4 text-center mt-2">
              <h4 className="text-xl font-bold text-white leading-tight">
                {p.provider}
              </h4>
              <p className="text-sm text-gray-400 mt-1">{p.plan}</p>
            </div>

            <div className="bg-gray-800 rounded-xl p-4 text-center mb-6">
              <p className="text-[11px] text-gray-400 uppercase tracking-widest mb-1">
                Estimated Rate
              </p>
              <p className="text-2xl font-bold text-emerald-400">
                {p.rate_or_premium}
              </p>
            </div>

            <div className="flex-1 space-y-3 mb-6">
              {p.features.slice(0, 3).map((f, j) => (
                <div key={j} className="flex items-start gap-2">
                  <CheckCircle2
                    size={16}
                    className="text-emerald-500 mt-0.5 shrink-0"
                  />
                  <span className="text-sm text-gray-300 leading-snug">
                    {f}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-xs text-gray-400 text-center italic mb-4">
              "{p.reason}"
            </p>

            <button
              onClick={() => window.open(p.url, "_blank")}
              className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-transform hover:scale-105 active:scale-95 ${
                p.rank === 1
                  ? "bg-emerald-600 hover:bg-emerald-500 text-white"
                  : "bg-gray-800 hover:bg-gray-700 text-white"
              }`}
            >
              {p.cta} <ArrowRight size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
