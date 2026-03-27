"use client";

import React from 'react';
import SIPCalculator from '@/components/calculators/SIPCalculator';
import { ChevronRight } from 'lucide-react';

export default function SIPCalculatorPage() {
  return (
    <div className="min-h-screen bg-gray-50/30 p-8 font-sans">
      <div className="max-w-5xl mx-auto">
        {/* BREADCRUMB */}
        <div className="flex items-center gap-1.5 text-[10px] font-black text-gray-400 uppercase tracking-widest mb-8">
          <span>Home</span>
          <ChevronRight size={10} />
          <span>Calculators</span>
          <ChevronRight size={10} />
          <span className="text-gray-900 border-b-2 border-red-500">SIP Calculator</span>
        </div>

        <div className="mb-12">
          <h1 className="text-4xl font-black tracking-tighter text-gray-900 mb-4">SIP Calculator</h1>
          <p className="text-gray-500 text-sm max-w-2xl leading-relaxed">
            Systematic Investment Plan (SIP) is a disciplined way of investing in mutual funds. 
            Use our calculator to estimate the future value of your monthly investments over time.
          </p>
        </div>

        <SIPCalculator />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-gray-100">
                <h3 className="text-sm font-black uppercase tracking-tight mb-4">How it works?</h3>
                <p className="text-xs font-medium text-gray-500 leading-relaxed">
                    A SIP calculator works on the principle of compound interest. By investing a fixed amount regularly, 
                    you benefit from rupee cost averaging and the power of compounding over the long term.
                </p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-gray-100">
                <h3 className="text-sm font-black uppercase tracking-tight mb-4">Benefits of SIP</h3>
                <ul className="text-xs font-medium text-gray-500 leading-relaxed list-disc pl-4 space-y-2">
                    <li>Instills financial discipline</li>
                    <li>Rupee cost averaging handles market volatility</li>
                    <li>Power of compounding maximizes long-term wealth</li>
                    <li>Flexible investment amounts</li>
                </ul>
            </div>
        </div>
      </div>
    </div>
  );
}
