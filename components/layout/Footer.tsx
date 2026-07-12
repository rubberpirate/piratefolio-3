"use client";

import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-black text-white py-8 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-white flex items-center justify-center rounded-sm transition-transform duration-300 group-hover:rotate-12">
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 text-black fill-current"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
            </svg>
          </div>
          <span className="font-bold text-xl tracking-tight text-white">
            Piratefolio
          </span>
        </Link>

        {/* Copyright */}
        <div className="text-zinc-400 text-sm font-medium text-center md:text-right">
          <p>© 2026 Piratefolio. Designed by @evrenshah & themed by @rubberpirate</p>
        </div>
      </div>
    </footer>
  );
}
