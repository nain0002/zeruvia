"use client";

import Link from "next/link";
import { ShoppingCart, Search, User } from "lucide-react";
import { motion } from "framer-motion";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-white/10 bg-[#050505]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-pink">
              ZERUVIA 2.0
            </Link>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="#scripts" className="text-gray-400 hover:text-white font-bold transition-colors">
              SERVICES
            </Link>
            <Link href="#pricing" className="text-gray-400 hover:text-white font-bold transition-colors">
              PRICING
            </Link>
            <Link href="/dashboard" className="text-gray-400 hover:text-white font-bold transition-colors">
              DASHBOARD
            </Link>
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-6">
            <button className="text-gray-400 hover:text-neon-blue transition-colors">
              <Search className="h-5 w-5" />
            </button>
            <button className="text-gray-400 hover:text-neon-pink transition-colors">
              <User className="h-5 w-5" />
            </button>
            <button className="text-gray-400 hover:text-elite-gold transition-colors relative">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -top-2 -right-2 bg-gradient-to-r from-neon-blue to-neon-pink text-white text-[10px] font-black rounded-full h-4 w-4 flex items-center justify-center">
                0
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
