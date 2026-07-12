"use client";

import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-black text-white py-8 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 relative overflow-hidden transition-transform duration-300 group-hover:rotate-12">
            <Image
              src="/images/luffy_octocat.png"
              alt="Luffy Octocat Logo"
              fill
              className="object-contain"
            />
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
