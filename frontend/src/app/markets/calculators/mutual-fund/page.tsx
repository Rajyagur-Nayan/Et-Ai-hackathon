"use client";

import React from 'react';
import MutualFundCalculator from '@/components/calculators/MutualFundCalculator';
import { ChevronRight } from 'lucide-react';

export default function MutualFundCalculatorPage() {
  return (
    <div className="min-h-screen bg-gray-50/30 p-8 font-sans">
      <div className="max-w-5xl mx-auto">
        {/* BREADCRUMB */}
        <div className="flex items-center gap-1.5 text-[10px] font-black text-gray-400 uppercase tracking-widest mb-8">
          <span>Home</span>
          <ChevronRight size={10} />
          <span>Calculators</span>
          <ChevronRight size={10} />
          <span className="text-gray-900 border-b-2 border-emerald-500">Mutual Fund Calculator</span>
        </div>

        <div className="mb-12">
          <h1 className="text-4xl font-black tracking-tighter text-gray-900 mb-4">Mutual Fund Calculator</h1>
          <p className="text-gray-500 text-sm max-w-2xl leading-relaxed">
            Estimate the future value of your lump sum investment in mutual funds. 
            Calculate potential returns based on your investment amount and expected annual growth rate.
          </p>
        </div>

        <MutualFundCalculator />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-gray-100">
                <h3 className="text-sm font-black uppercase tracking-tight mb-4">Lump Sum Investing</h3>
                <p className="text-xs font-medium text-gray-500 leading-relaxed">
                    Lump sum investing is when you invest a significant amount of money in one go. 
                    It's ideal when you have a large sum of money available and want to put it to work in the market.
                </p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-gray-100">
                <h3 className="text-sm font-black uppercase tracking-tight mb-4">Key Considerations</h3>
                <ul className="text-xs font-medium text-gray-500 leading-relaxed list-disc pl-4 space-y-2">
                    <li>Market timing can affect lump sum returns</li>
                    <li>Power of compounding grows wealth exponentially over time</li>
                    <li>Ideal for long-term financial goals</li>
                    <li>Risk is higher compared to staggered SIP investments</li>
                </ul>
            </div>
        </div>
      </div>
    </div>
  );
}
