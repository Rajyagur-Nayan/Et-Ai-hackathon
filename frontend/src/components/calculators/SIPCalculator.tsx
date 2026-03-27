"use client";

import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const SIPCalculator = () => {
  const [monthlyInvestment, setMonthlyInvestment] = useState(5000);
  const [expectedReturn, setExpectedReturn] = useState(12);
  const [timePeriod, setTimePeriod] = useState(10);
  const [results, setResults] = useState({
    investedAmount: 0,
    estReturns: 0,
    totalValue: 0
  });

  const calculateSIP = () => {
    const P = monthlyInvestment;
    const i = expectedReturn / 100 / 12;
    const n = timePeriod * 12;

    const futureValue = P * [((Math.pow(1 + i, n) - 1) / i)] * (1 + i);
    const invested = P * n;
    const returns = futureValue - invested;

    setResults({
      investedAmount: Math.round(invested),
      estReturns: Math.round(returns),
      totalValue: Math.round(futureValue)
    });
  };

  useEffect(() => {
    calculateSIP();
  }, [monthlyInvestment, expectedReturn, timePeriod]);

  const data = [
    { name: 'Invested Amount', value: results.investedAmount },
    { name: 'Estimated Returns', value: results.estReturns },
  ];

  const COLORS = ['#e5e7eb', '#ef4444'];

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* INPUTS */}
        <div className="space-y-8">
          <div>
            <div className="flex justify-between mb-4">
              <label className="text-xs font-black uppercase tracking-widest text-gray-500">Monthly Investment</label>
              <div className="bg-gray-50 px-3 py-1 rounded-md border border-gray-100 text-sm font-black">₹ {monthlyInvestment.toLocaleString()}</div>
            </div>
            <input 
              type="range" min="500" max="100000" step="500"
              value={monthlyInvestment} 
              onChange={(e) => setMonthlyInvestment(Number(e.target.value))}
              className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-red-500"
            />
          </div>

          <div>
            <div className="flex justify-between mb-4">
              <label className="text-xs font-black uppercase tracking-widest text-gray-500">Expected Return (p.a)</label>
              <div className="bg-gray-50 px-3 py-1 rounded-md border border-gray-100 text-sm font-black">{expectedReturn}%</div>
            </div>
            <input 
              type="range" min="1" max="30" step="0.5"
              value={expectedReturn} 
              onChange={(e) => setExpectedReturn(Number(e.target.value))}
              className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-red-500"
            />
          </div>

          <div>
            <div className="flex justify-between mb-4">
              <label className="text-xs font-black uppercase tracking-widest text-gray-500">Time Period (Years)</label>
              <div className="bg-gray-50 px-3 py-1 rounded-md border border-gray-100 text-sm font-black">{timePeriod} Yr</div>
            </div>
            <input 
              type="range" min="1" max="40" step="1"
              value={timePeriod} 
              onChange={(e) => setTimePeriod(Number(e.target.value))}
              className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-red-500"
            />
          </div>

          <div className="pt-6 grid grid-cols-1 gap-4">
            <div className="flex justify-between items-center py-3 border-b border-gray-50">
              <span className="text-xs font-bold text-gray-400 uppercase">Invested Amount</span>
              <span className="text-sm font-black">₹ {results.investedAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-gray-50">
              <span className="text-xs font-bold text-gray-400 uppercase">Est. Returns</span>
              <span className="text-sm font-black text-green-600">₹ {results.estReturns.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className="text-xs font-bold text-gray-900 uppercase">Total Value</span>
              <span className="text-lg font-black text-red-600">₹ {results.totalValue.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* VISUALIZATION */}
        <div className="flex flex-col items-center justify-center bg-gray-50/50 rounded-2xl p-6 border border-gray-100">
           <div className="h-64 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} strokeWidth={0} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '10px', fontWeight: 'bold' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">Total</span>
                <span className="text-sm font-black tracking-tighter text-gray-900 border-b-2 border-red-500">₹ {(results.totalValue / 100000).toFixed(2)}L</span>
            </div>
           </div>
           
           <div className="mt-8 flex gap-8">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gray-200"></div>
                <span className="text-[10px] font-bold text-gray-500 uppercase">Invested</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span className="text-[10px] font-bold text-gray-500 uppercase">Returns</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default SIPCalculator;
