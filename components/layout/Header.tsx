"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X, Sun, Moon } from "lucide-react";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Load and apply initial theme
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);

    // Initial theme setup
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialTheme = savedTheme || (systemPrefersDark ? "dark" : "light");
    setTheme(initialTheme);
    if (initialTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const navItems = [
    { name: "About Me", href: "/#about" },
    { name: "Skills", href: "/#skills" },
    { name: "Project", href: "/projects" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact Me", href: "/#contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled 
          ? "bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-900" 
          : "bg-white dark:bg-black border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-black dark:bg-white flex items-center justify-center rounded-sm transition-transform duration-300 group-hover:rotate-12">
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 text-white dark:text-black fill-current"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
            </svg>
          </div>
          <span className="font-bold text-xl tracking-tight text-black dark:text-white">
            Piratefolio
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-black dark:text-white hover:text-zinc-600 dark:hover:text-zinc-300 font-semibold text-base transition-colors"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Desktop Actions (Toggle Theme + Resume) */}
        <div className="hidden md:flex items-center gap-4">
          {/* Light/Dark Toggle Button */}
          <button
            onClick={toggleTheme}
            className="w-11 h-11 border border-black dark:border-white hover:bg-zinc-100 dark:hover:bg-zinc-900 flex items-center justify-center rounded-[4px] transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "light" ? (
              <Moon size={20} className="text-black" />
            ) : (
              <Sun size={20} className="text-white" />
            )}
          </button>

          {/* Resume Button */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-black text-white dark:bg-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200 px-5 py-3 text-base font-bold transition-all border border-black dark:border-white rounded-[4px]"
          >
            <span>Resume</span>
            <img
              src="/icons/download.svg"
              alt="Download"
              className="w-5 h-5 invert dark:invert-0 transition-all duration-300"
            />
          </a>
        </div>

        {/* Mobile menu and theme buttons */}
        <div className="flex md:hidden items-center gap-3">
          {/* Mobile Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="w-10 h-10 border border-black dark:border-white hover:bg-zinc-100 dark:hover:bg-zinc-900 flex items-center justify-center rounded-[4px] transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "light" ? (
              <Moon size={18} className="text-black" />
            ) : (
              <Sun size={18} className="text-white" />
            )}
          </button>

          {/* Hamburger Menu Toggle using custom SVG */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-10 h-10 border border-black dark:border-white hover:bg-zinc-100 dark:hover:bg-zinc-900 flex items-center justify-center rounded-[4px]"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X size={20} className="text-black dark:text-white" />
            ) : (
              <img
                src="/icons/material-symbols_menu.svg"
                alt="Menu"
                className="w-6 h-6 dark:invert"
              />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden border-b border-zinc-200 dark:border-zinc-900 bg-white dark:bg-black w-full px-4 pt-4 pb-6 space-y-4 absolute top-20 left-0 shadow-lg transition-all duration-350">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-black dark:text-white hover:text-zinc-600 dark:hover:text-zinc-300 font-semibold text-lg py-2 transition-colors border-b border-zinc-100 dark:border-zinc-900"
              >
                {item.name}
              </a>
            ))}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 bg-black text-white dark:bg-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200 py-3 text-base font-bold transition-all border border-black dark:border-white rounded-[4px] mt-2"
            >
              <span>Resume</span>
              <img
                src="/icons/download.svg"
                alt="Download"
                className="w-5 h-5 invert dark:invert-0"
              />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
