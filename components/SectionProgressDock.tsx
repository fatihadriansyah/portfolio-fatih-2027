'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  Sparkles,
  User,
  Camera,
  Briefcase,
  Layers,
  Clapperboard,
  Mail,
} from 'lucide-react';

const SECTIONS = [
  { id: 'hero', label: 'Home', icon: Sparkles },
  { id: 'about', label: 'About', icon: User },
  { id: 'skills', label: 'Skills', icon: Camera },
  { id: 'experience', label: 'Journey', icon: Briefcase },
  { id: 'stack', label: 'Stack', icon: Layers },
  { id: 'showcase', label: 'Showcase', icon: Clapperboard },
  { id: 'contact', label: 'Contact', icon: Mail },
];

/**
 * Right-side iOS-style frosted glassmorphism dock displaying centered section icons
 * with a progressive liquid-purple gradient fill driven by scroll depth.
 */
export default function SectionProgressDock() {
  const [activeId, setActiveId] = useState('hero');
  const activeIdRef = useRef('hero');

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });
  const fillScaleY = useTransform(smoothProgress, [0, 1], [0.22, 1.38]);

  useEffect(() => {
    let rafId = 0;

    const measureActiveSection = () => {
      rafId = 0;
      const triggerY = window.innerHeight * 0.42;
      let current = SECTIONS[0].id;

      for (const section of SECTIONS) {
        const el = document.getElementById(section.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = section.id;
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        current = 'contact';
      }

      if (current !== activeIdRef.current) {
        activeIdRef.current = current;
        setActiveId(current);
      }
    };

    const scheduleCheck = () => {
      if (!rafId) rafId = requestAnimationFrame(measureActiveSection);
    };

    measureActiveSection();
    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
    };
  }, []);

  const handleNavigate = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <aside
      aria-label="Section progress navigation"
      className="fixed right-3 lg:right-5 top-1/2 -translate-y-1/2 z-40 hidden md:flex items-center"
    >
      {/* iOS GLASSMORPHISM CAPSULE (CENTERED ICONS + PROGRESSIVE PURPLE GLASS FILL) */}
      <div className="relative p-1.5 rounded-full backdrop-blur-xl bg-white/75 dark:bg-zinc-900/75 border border-white/80 dark:border-white/15 ring-1 ring-purple-500/10 dark:ring-white/10 shadow-[0_12px_36px_rgba(88,28,135,0.12),inset_0_1px_1px_rgba(255,255,255,0.9)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.12)] transition-colors duration-300">
        {/* SCROLL-LINKED LIQUID PURPLE GRADIENT FILL INSIDE GLASS */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full overflow-hidden z-0"
        >
          <motion.div
            style={{ scaleY: fillScaleY }}
            className="w-full h-full origin-top bg-gradient-to-b from-purple-500/26 via-violet-400/14 via-60% to-transparent dark:from-purple-500/40 dark:via-violet-500/22 dark:via-60% dark:to-transparent will-change-transform"
          />
        </div>

        {/* CENTERED SECTION ICON BUTTONS */}
        <nav className="relative z-10 flex flex-col items-center gap-1">
          {SECTIONS.map((section) => {
            const Icon = section.icon;
            const isActive = activeId === section.id;

            return (
              <button
                key={section.id}
                type="button"
                onClick={() => handleNavigate(section.id)}
                aria-label={`Jump to ${section.label}`}
                aria-current={isActive ? 'location' : undefined}
                className={`group relative w-8 h-8 md:w-9 md:h-9 rounded-full flex items-center justify-center transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="iosGlassDockActive"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-600 to-violet-500 dark:from-purple-500 dark:to-fuchsia-500 shadow-[0_4px_14px_rgba(147,51,234,0.45)] -z-10"
                  />
                )}

                <Icon size={15} strokeWidth={isActive ? 2.2 : 1.8} />

                <span className="pointer-events-none absolute right-full mr-3 px-2.5 py-1 rounded-full text-[11px] font-mono tracking-wider uppercase whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 bg-white/95 dark:bg-zinc-900/95 text-zinc-900 dark:text-white border border-purple-200/70 dark:border-white/15 shadow-md">
                  {section.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
