"use client";

import { Search, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function MarketsTopBar() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center shadow-sm flex-shrink-0">
      <div className="flex items-center gap-6">
        <Link href="/markets/dashboard" className="flex items-center gap-2 cursor-pointer">
          <div className="bg-red-500 text-white font-bold p-1 rounded-sm tracking-tight leading-none">
            ET
          </div>
          <span className="text-xl font-extrabold text-[#1a1a1a]">
            Markets
          </span>
        </Link>
        <a
          href="/dashboard"
          className="text-sm font-semibold text-gray-500 hover:text-black flex items-center gap-1 transition"
        >
          <ArrowRight
            size={14}
            className="text-red-500 transform rotate-180"
          />{" "}
          Switch To <span className="text-red-500">ET</span>
        </a>

        <div className="relative hidden lg:block ml-4">
          <Search
            className="absolute left-3 top-2.5 text-gray-400"
            size={16}
          />
          <input
            type="text"
            placeholder="Search Industry"
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-full w-80 text-sm focus:outline-none focus:border-red-500 transition bg-gray-50"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="border border-red-500 text-red-500 font-bold px-4 py-1.5 rounded text-sm hover:bg-red-50 transition flex items-center gap-1 shadow-sm bg-white">
          <span className="text-red-500">▶</span> Subscribe
        </button>
        <button className="font-bold text-sm text-gray-800 hover:text-black">
          Sign In
        </button>
      </div>
    </header>
  );
}
