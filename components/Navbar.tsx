'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import type { PortfolioTheme } from '@/lib/usePortfolioTheme';

interface NavbarProps {
  theme: PortfolioTheme;
  onToggleTheme: () => void;
}

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Anthology', href: 'https://novelfatih.vercel.app/' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const toggleMenu = () => setIsMobileMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMobileMenuOpen(false);

  const handleHashClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    closeMenu();
    if (!href.startsWith('#')) return;
    const id = href.slice(1);
    const target = document.getElementById(id);
    if (!target) return;

    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* FLOATING STICKY GLASSMORPHIC NAVBAR */}
      <header className="fixed top-4 md:top-6 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
        <motion.nav
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto mx-auto max-w-5xl rounded-full px-5 md:px-7 py-3 flex items-center justify-between backdrop-blur-xl bg-white/80 dark:bg-zinc-900/75 border border-purple-200/70 dark:border-white/15 shadow-[0_8px_28px_rgba(124,58,237,0.08),inset_0_1px_1px_rgba(255,255,255,0.85)] dark:shadow-[0_8px_28px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.08)] transition-colors duration-300"
        >
          {/* BRAND */}
          <Link
            href="#hero"
            onClick={(e) => handleHashClick(e, '#hero')}
            className="text-xl md:text-2xl font-bold tracking-tighter text-zinc-900 dark:text-white hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
          >
            FATIH<span className="text-purple-600 dark:text-purple-400">.</span>
          </Link>

          {/* DESKTOP NAV LINKS */}
          <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600 dark:text-zinc-300">
            {navLinks.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={(e) => handleHashClick(e, item.href)}
                  className="hover:text-purple-600 dark:hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* RIGHT ACTIONS: THEME TOGGLE + MOBILE MENU BUTTON */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark'
                  ? 'Switch to Light Mode'
                  : 'Switch to Dark Mode'
              }
              title={
                theme === 'dark'
                  ? 'Switch to Light Mode'
                  : 'Switch to Dark Mode'
              }
              className="relative w-10 h-10 rounded-full flex items-center justify-center border border-purple-200/80 dark:border-white/15 bg-white/90 dark:bg-zinc-800/85 text-zinc-800 dark:text-zinc-100 hover:border-purple-400 dark:hover:border-purple-400/60 hover:text-purple-600 dark:hover:text-purple-300 shadow-sm transition-all duration-200 cursor-pointer"
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === 'dark' ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -60, opacity: 0, scale: 0.6 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 60, opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center justify-center"
                  >
                    <Sun size={17} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 60, opacity: 0, scale: 0.6 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -60, opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center justify-center"
                  >
                    <Moon size={17} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={toggleMenu}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="md:hidden w-10 h-10 rounded-full flex items-center justify-center border border-purple-200/80 dark:border-white/15 bg-white/90 dark:bg-zinc-800/85 text-zinc-900 dark:text-white cursor-pointer transition-colors"
            >
              {isMobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </motion.nav>
      </header>

      {/* MOBILE FULLSCREEN MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 bg-white/95 dark:bg-black/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={(e) => handleHashClick(e, item.href)}
                className="text-4xl font-bold text-zinc-900 dark:text-white hover:text-purple-600 dark:hover:text-purple-400 transition-colors tracking-tighter"
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
