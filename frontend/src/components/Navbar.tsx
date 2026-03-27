"use client";

import Link from "next/link";
import { User, Menu, Bell, X, Search, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function Navbar({
  userType = "investor",
}: {
  userType?: string;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreDropdown, setMoreDropdown] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-40 w-full bg-black border-b border-[#222] backdrop-blur-md bg-opacity-95">
        <div className="max-w-[1600px] mx-auto px-4 lg:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button
              onClick={() => setMenuOpen(true)}
              className="text-white hover:text-sky-400 transition-colors hidden md:block"
            >
              <Menu size={24} />
            </button>
            <button
              onClick={() => setMenuOpen(true)}
              className="md:hidden text-white"
            >
              <Menu size={24} />
            </button>

            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-white text-black font-extrabold text-xl px-2 py-1 tracking-tighter shadow-sm group-hover:bg-gray-200 transition-colors">
                ET
              </div>
              <span className="text-white font-bold tracking-tight text-lg hidden sm:block">
                AI Concierge
              </span>
            </Link>
          </div>

          {/* Smart Navbar Links (Center) */}
          <div className="hidden lg:flex items-center gap-6 text-[13px] font-semibold tracking-wide text-gray-400 uppercase">
            <Link
              href="/"
              className="text-white relative after:content-[''] after:absolute after:bottom-[-22px] after:left-0 after:w-full after:h-[3px] after:bg-sky-500"
            >
              HOME
            </Link>
            <Link
              href="/markets"
              className="hover:text-white transition-colors"
            >
              MARKETS
            </Link>
            <Link
              href="/ipo-hub"
              className="hover:text-white transition-colors"
            >
              IPO HUB
            </Link>
            <Link
              href="/learning"
              className="hover:text-white transition-colors"
            >
              LEARNING
            </Link>
            <Link href="/wealth" className="hover:text-white transition-colors">
              WEALTH
            </Link>
            <Link href="/news" className="hover:text-white transition-colors">
              NEWS
            </Link>
            <Link
              href="/ai-advisor"
              className="hover:text-white transition-colors"
            >
              AI ADVISOR
            </Link>

            {/* More Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setMoreDropdown(true)}
              onMouseLeave={() => setMoreDropdown(false)}
            >
              <button className="flex items-center gap-1 hover:text-white transition-colors uppercase">
                MORE <ChevronDown size={14} />
              </button>
              <AnimatePresence>
                {moreDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full right-0 mt-4 w-48 bg-[#111] border border-[#333] rounded-lg shadow-2xl overflow-hidden capitalize z-50 text-gray-300"
                  >
                    <Link
                      href="#"
                      className="block px-4 py-3 hover:bg-[#222] hover:text-white transition"
                    >
                      Mutual Funds
                    </Link>
                    <Link
                      href="#"
                      className="block px-4 py-3 hover:bg-[#222] hover:text-white transition"
                    >
                      Crypto
                    </Link>
                    <Link
                      href="#"
                      className="block px-4 py-3 hover:bg-[#222] hover:text-white transition"
                    >
                      Real Estate
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Nav */}
          <div className="flex items-center gap-5">
            <button className="text-gray-400 hover:text-white transition-colors hidden sm:block">
              <Search size={20} />
            </button>
            <button className="text-gray-400 hover:text-white transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-[2px] right-[2px] w-2 h-2 bg-[#ff4d4f] rounded-full animate-pulse border border-black"></span>
            </button>

            <div className="h-8 w-[1px] bg-[#333] hidden sm:block"></div>

            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="w-8 h-8 rounded-full bg-[#111] border border-[#333] flex items-center justify-center text-gray-300 group-hover:border-sky-500 transition-colors">
                <User size={16} />
              </div>
              <span className="text-sm font-medium text-white hidden sm:block capitalize">
                {userType}
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* Hamburger Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="fixed top-0 left-0 w-[300px] h-full bg-[#0a0a0a] border-r border-[#222] z-50 flex flex-col shadow-2xl"
            >
              <div className="p-6 flex items-center justify-between border-b border-[#222]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#111] border border-[#333] flex items-center justify-center text-white">
                    <User size={20} />
                  </div>
                  <div>
                    <h3 className="text-white font-bold capitalize">
                      {userType}
                    </h3>
                    <p className="text-xs text-sky-400">Pro Member</p>
                  </div>
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white bg-[#111] rounded-full hover:bg-[#222] transition"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
                <Link
                  href="#"
                  className="block py-3 px-4 rounded-xl text-gray-300 hover:text-white hover:bg-[#111] transition font-medium"
                >
                  Profile Details
                </Link>
                <Link
                  href="#"
                  className="block py-3 px-4 rounded-xl text-gray-300 hover:text-white hover:bg-[#111] transition font-medium"
                >
                  My Watchlist
                </Link>
                <Link
                  href="#"
                  className="block py-3 px-4 rounded-xl text-gray-300 hover:text-white hover:bg-[#111] transition font-medium"
                >
                  Saved Articles
                </Link>
                <div className="my-4 border-t border-[#222]"></div>
                <Link
                  href="#"
                  className="block py-3 px-4 rounded-xl text-gray-300 hover:text-white hover:bg-[#111] transition font-medium"
                >
                  Financial Tools
                </Link>
                <Link
                  href="#"
                  className="block py-3 px-4 rounded-xl text-gray-300 hover:text-white hover:bg-[#111] transition font-medium"
                >
                  Loans & Insurance Marketplace
                </Link>
                <div className="my-4 border-t border-[#222]"></div>
                <Link
                  href="#"
                  className="block py-3 px-4 rounded-xl text-gray-300 hover:text-white hover:bg-[#111] transition font-medium"
                >
                  Settings & Privacy
                </Link>
                <button
                  onClick={() => {
                    localStorage.removeItem("token");
                    localStorage.removeItem("chat_session_id");
                    window.location.href = "/login";
                  }}
                  className="block w-full text-left py-3 px-4 rounded-xl text-[#ff4d4f] hover:bg-[#ff4d4f]/10 transition font-medium"
                >
                  Log Out
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
