"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";

interface TickerItem {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
}

const mockData: TickerItem[] = [
  { symbol: "NIFTY 50", price: 22040.50, change: 120.40, changePercent: 0.55 },
  { symbol: "SENSEX", price: 72643.20, change: -45.10, changePercent: -0.06 },
  { symbol: "BANKNIFTY", price: 46890.00, change: 210.80, changePercent: 0.45 },
  { symbol: "RELIANCE", price: 2987.45, change: 45.20, changePercent: 1.54 },
  { symbol: "TCS", price: 4120.60, change: -12.30, changePercent: -0.30 },
  { symbol: "HDFCBANK", price: 1445.80, change: 8.50, changePercent: 0.59 },
  { symbol: "INFY", price: 1675.20, change: 15.40, changePercent: 0.93 },
  { symbol: "ITC", price: 410.25, change: -2.10, changePercent: -0.51 },
];

export default function MarketTicker() {
  // We duplicate the array to create an infinite scroll illusion
  const doubledData = [...mockData, ...mockData];

  return (
    <div className="w-full bg-[#0a0a0a] border-b border-[#222] overflow-hidden flex items-center h-12">
      <div className="flex-shrink-0 bg-[#111] border-r border-[#222] px-4 h-full flex items-center z-10 font-bold text-xs text-white tracking-widest uppercase">
        LIVE MARKETS
      </div>
      
      <div className="flex-1 overflow-hidden relative h-full flex items-center">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10"></div>
        
        <motion.div
          animate={{ x: [0, -2000] }}
          transition={{ ease: "linear", duration: 30, repeat: Infinity }}
          className="flex whitespace-nowrap items-center h-full"
        >
          {doubledData.map((item, idx) => {
            const isPositive = item.change >= 0;
            const ColorClass = isPositive ? "text-[#00ff9c]" : "text-[#ff4d4f]";
            const Icon = isPositive ? TrendingUp : TrendingDown;

            return (
              <div 
                key={`${item.symbol}-${idx}`} 
                className="flex items-center gap-3 px-6 h-full border-r border-[#222]/50 hover:bg-[#111] transition-colors cursor-pointer"
              >
                <span className="font-semibold text-white text-sm tracking-wide">
                  {item.symbol}
                </span>
                <span className="font-mono text-sm text-gray-300">
                  {item.price.toFixed(2)}
                </span>
                <div className={`flex items-center gap-1 font-mono text-xs font-medium ${ColorClass}`}>
                  <Icon size={12} strokeWidth={3} />
                  <span>{Math.abs(item.change).toFixed(2)}</span>
                  <span>({Math.abs(item.changePercent).toFixed(2)}%)</span>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
