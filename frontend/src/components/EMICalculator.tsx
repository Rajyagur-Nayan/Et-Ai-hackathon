"use client";

import { useState, useEffect } from "react";
import { api } from "@/lib/api";

export default function EMICalculator() {
  const [principal, setPrincipal] = useState(5000000);
  const [rate, setRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);
  const [results, setResults] = useState({
    emi: 0,
    total_interest: 0,
    total_payment: 0,
  });

  useEffect(() => {
    // Simple frontend calc for real-time to avoid API spam,
    // or trigger API if debounced. We'll do local matching backend logic:
    const monthlyRate = rate / (12 * 100);
    const months = tenure * 12;
    if (monthlyRate === 0 || months === 0) return;

    const emi =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);
    const totalPayment = emi * months;

    setResults({
      emi: Math.round(emi),
      total_interest: Math.round(totalPayment - principal),
      total_payment: Math.round(totalPayment),
    });
  }, [principal, rate, tenure]);

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl w-full max-w-xl mx-auto">
      <h3 className="text-xl font-bold text-white mb-6">
        Home Loan EMI Calculator
      </h3>

      <div className="space-y-6">
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-gray-400">
              Loan Amount
            </label>
            <span className="text-emerald-400 font-bold">
              ₹{(principal / 100000).toFixed(1)} Lakhs
            </span>
          </div>
          <input
            type="range"
            min="1000000"
            max="50000000"
            step="500000"
            value={principal}
            onChange={(e) => setPrincipal(Number(e.target.value))}
            className="w-full accent-emerald-500"
          />
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-gray-400">
              Tenure (Years)
            </label>
            <span className="text-emerald-400 font-bold">{tenure} Years</span>
          </div>
          <input
            type="range"
            min="5"
            max="30"
            step="1"
            value={tenure}
            onChange={(e) => setTenure(Number(e.target.value))}
            className="w-full accent-emerald-500"
          />
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-gray-400">
              Interest Rate (% p.a.)
            </label>
            <span className="text-emerald-400 font-bold">{rate}%</span>
          </div>
          <input
            type="range"
            min="7.0"
            max="15.0"
            step="0.1"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="w-full accent-emerald-500"
          />
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4">
        <div className="bg-gray-800 rounded-xl p-4 text-center border border-gray-700">
          <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">
            Monthly EMI
          </p>
          <p className="text-2xl font-bold text-white">
            ₹{results.emi.toLocaleString()}
          </p>
        </div>
        <div className="bg-gray-800 rounded-xl p-4 text-center border border-gray-700">
          <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">
            Total Interest
          </p>
          <p className="text-xl font-bold text-red-400">
            ₹{results.total_interest.toLocaleString()}
          </p>
        </div>
      </div>

      <button className="w-full mt-6 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl transition-colors">
        Check Lowest Rates
      </button>
    </div>
  );
}
