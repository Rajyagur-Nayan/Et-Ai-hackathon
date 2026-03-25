"use client";

import Sidebar from "@/components/Sidebar";
import MarketsTopBar from "@/components/MarketsTopBar";

export default function MarketsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-white text-black font-sans overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-y-auto relative bg-[#f8f9fa] hide-scrollbar">
        <MarketsTopBar />
        {children}
      </div>
    </div>
  );
}
