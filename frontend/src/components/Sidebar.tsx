"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Plus } from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentCat = searchParams.get("cat");

  const menuItems = [
    { name: "Dashboard", href: "/markets/dashboard" },
    { name: "Stocks", href: "/markets/stocks" },
    { name: "Technical Signals", href: "/markets/technical-signals" },
    { name: "Sectors", href: "/markets/sectors" },
    { name: "Indices", href: "/markets/indices" },
    { name: "FII DII", href: "/markets/fii-dii" },
    { name: "Earnings", href: "/markets/earnings" },
    { name: "Corporate Actions", href: "/markets/corporate-actions" },
    { name: "Announcements", href: "/markets/announcements" },
    { name: "Technical Chart", href: "/markets/technical-chart" },
    { name: "Golden Cross", href: "/markets/technical-signals/golden-cross" },
  ];

  const learnItems = [
    { name: "Technical Learn", href: "/markets/learning?cat=Technical" },
    { name: "Value Learn", href: "/markets/learning?cat=Value" },
    { name: "Earnings Learn", href: "/markets/learning?cat=Earnings" },
    { name: "IPO Learn", href: "/markets/learning?cat=IPO" },
    { name: "SIP Learn", href: "/markets/learning?cat=SIP" },
    { name: "Trading Learn", href: "/markets/learning?cat=Trading" },
    { name: "Investment Learn", href: "/markets/learning?cat=Investment" },
  ];

  return (
    <aside
      className="w-[260px] flex-shrink-0 border-r border-gray-200 overflow-y-auto hidden md:flex flex-col hide-scrollbar"
      style={{ backgroundColor: "#fff2ed" }}
    >
      <div className="py-6 px-4 space-y-1 text-sm font-semibold tracking-wide text-gray-800">
        {/* Section 1 */}
        <div className="flex items-center gap-2 mb-2 font-bold text-black border-b border-gray-200 pb-2">
          <span className="w-1.5 h-4 bg-red-500 rounded"></span> Markets
        </div>
        <div className="pl-4 space-y-3 pb-4">
          {menuItems.map((item) => (
            <Link
              key={item.href + item.name}
              href={item.href}
              className={`block transition flex items-center justify-between pr-2 ${
                pathname === item.href
                  ? "font-bold text-black bg-white -ml-4 pl-8 py-2 border-l-4 border-red-500 shadow-sm"
                  : "hover:text-red-500"
              }`}
            >
              {item.name}
              {item.name === "Live Stream" && (
                <span className="bg-red-500 text-white text-[8px] px-1 rounded uppercase ml-2">
                  New
                </span>
              )}
            </Link>
          ))}
        </div>

        {/* Section: Financial Tools */}
        <div className="flex items-center gap-2 mt-4 font-bold text-black py-2">
          <span className="w-1.5 h-4 bg-emerald-500 rounded"></span> Financial Tools
        </div>
        <div className="pl-4 space-y-3 pb-4 border-b border-gray-200">
          <Link
            href="/markets/calculators/sip"
            className={`block transition ${
              pathname === "/markets/calculators/sip"
                ? "font-bold text-black bg-white -ml-4 pl-8 py-2 border-l-4 border-emerald-500 shadow-sm"
                : "hover:text-emerald-500"
            }`}
          >
            SIP Calculator
          </Link>
          <Link
            href="/markets/calculators/mutual-fund"
            className={`block transition ${
              pathname === "/markets/calculators/mutual-fund"
                ? "font-bold text-black bg-white -ml-4 pl-8 py-2 border-l-4 border-emerald-500 shadow-sm"
                : "hover:text-emerald-500"
            }`}
          >
            Mutual Fund Calculator
          </Link>
        </div>

        {/* Section 2: ET Learn */}
        <div className="flex items-center gap-2 mt-4 font-bold text-black py-2">
          <span className="w-1.5 h-4 bg-indigo-500 rounded"></span> ET Learn Hub
        </div>
        <div className="pl-4 space-y-3 pb-4 border-b border-gray-200">
          {learnItems.map((item) => {
            const itemCat = item.href.split("?cat=")[1];
            // Highlight Technical by default if no cat param is present
            const isActive =
              pathname === "/markets/learning" &&
              (currentCat === itemCat ||
                (!currentCat && itemCat === "Technical"));

            return (
              <Link
                key={item.href + item.name}
                href={item.href}
                className={`block transition ${
                  isActive
                    ? "font-bold text-black bg-white -ml-4 pl-8 py-2 border-l-4 border-indigo-500 shadow-sm"
                    : "hover:text-indigo-500"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* Other links */}
        <div className="pt-2 space-y-4">
          <Link
            href="/markets/watchlist"
            className={`flex items-center gap-2 font-bold transition ${
              pathname === "/markets/watchlist"
                ? "text-amber-500"
                : "hover:text-red-500"
            }`}
          >
            <span
              className={
                pathname === "/markets/watchlist"
                  ? "text-amber-500"
                  : "text-red-500"
              }
            >
              ★
            </span>{" "}
            My Watchlist
          </Link>
          <Link
            href="/markets/news"
            className={`flex items-center gap-2 font-bold transition ${
              pathname === "/markets/news"
                ? "text-red-500 underline"
                : "hover:text-red-500"
            }`}
          >
            <span>📰</span> News
          </Link>
          <Link
            href="/markets/stock-recos"
            className={`flex items-center gap-2 font-bold transition ${
              pathname === "/markets/stock-recos"
                ? "text-blue-500"
                : "hover:text-red-500"
            }`}
          >
            <span>📊</span> Stock Recos
          </Link>
          <Link
            href="/markets/screeners"
            className={`flex items-center gap-2 font-bold transition ${
              pathname === "/markets/screeners"
                ? "text-purple-500"
                : "hover:text-red-500"
            }`}
          >
            <span>🔍</span> Screeners
          </Link>
          <Link
            href="/markets/ai-futures"
            className={`flex items-center justify-between font-bold transition pr-2 ${
              pathname === "/markets/ai-futures"
                ? "font-bold text-black bg-white -ml-4 pl-8 py-2 border-l-4 border-red-500 shadow-sm"
                : "hover:text-red-500"
            }`}
          >
            <span className="flex items-center gap-2">
              <span>🚀</span> AI Futures
            </span>
            <span className="bg-red-500 text-white text-[8px] px-1 rounded uppercase">
              New
            </span>
          </Link>
        </div>
      </div>
    </aside>
  );
}
