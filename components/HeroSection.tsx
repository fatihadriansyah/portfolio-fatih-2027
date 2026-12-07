'use client';

import { useRef, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from 'framer-motion';
import {
  Camera,
  PenTool,
  Clapperboard,
  ArrowDown,
  ArrowUpRight,
  Aperture,
  Sparkles,
  User,
} from 'lucide-react';

// === KONFIGURASI FOTO HALF-BODY HERO ===
const HERO_PORTRAIT_SRC = '/hero-portrait.jpg';

const subscribeFinePointer = (callback: () => void) => {
  const mq = window.matchMedia('(pointer: fine)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
};

const getFinePointerSnapshot = () =>
  window.matchMedia('(pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const getServerSnapshot = () => false;

const heroDisciplines = [
  { label: 'Photography', icon: Camera },
  { label: 'Graphic Design', icon: PenTool },
  { label: 'Video Editing', icon: Clapperboard },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const canParallax = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getServerSnapshot
  );

  // Cursor-following subtle aura & layered parallax values (zero React re-renders)
  const cursorX = useMotionValue(50);
  const cursorY = useMotionValue(45);
  const rawOffsetX = useMotionValue(0);
  const rawOffsetY = useMotionValue(0);

  const springConfig = { stiffness: 140, damping: 22, mass: 0.4 };
  const smoothOffsetX = useSpring(rawOffsetX, springConfig);
  const smoothOffsetY = useSpring(rawOffsetY, springConfig);

  const backCardX = useTransform(smoothOffsetX, (v) => -v * 1.4);
  const backCardY = useTransform(smoothOffsetY, (v) => -v * 1.25);
  const badge1X = useTransform(smoothOffsetX, (v) => v * 1.8);
  const badge1Y = useTransform(smoothOffsetY, (v) => v * 1.75);
  const badge2X = useTransform(smoothOffsetX, (v) => -v * 1.6);
  const badge2Y = useTransform(smoothOffsetY, (v) => v * 1.75);

  const cursorAura = useMotionTemplate`radial-gradient(620px circle at ${cursorX}% ${cursorY}%, rgba(168, 85, 247, 0.14), transparent 65%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!canParallax || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    cursorX.set(px);
    cursorY.set(py);

    const nx = (px - 50) / 50; // -1..1
    const ny = (py - 50) / 50;

    rawOffsetX.set(nx * 10);
    rawOffsetY.set(ny * 8);
  };

  const handleMouseLeave = () => {
    rawOffsetX.set(0);
    rawOffsetY.set(0);
  };

  const handleExploreClick = () => {
    const target = document.getElementById('showcase');
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-gradient-to-b from-white via-[#F6F1FF] to-white dark:from-[#06050A] dark:via-[#0D0818] dark:to-black text-zinc-900 dark:text-white transition-colors duration-300 pt-24 pb-16"
    >
      {/* === 1. ARCHITECTURAL DOT/GRID TEXTURE (RADIAL FADED, ZERO LAG) === */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-65 dark:opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(147, 51, 234, 0.22) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage:
            'radial-gradient(ellipse 75% 70% at 50% 48%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 70% at 50% 48%, black 35%, transparent 100%)',
        }}
      />

      {/* === 2. SOFT ANIMATED GLOWING PURPLE AMBIENT GRADIENTS === */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          animate={{
            x: [0, 28, -14, 0],
            y: [0, 18, -14, 0],
            scale: [1, 1.05, 0.97, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-40 -left-32 w-[620px] h-[620px] md:w-[820px] md:h-[820px] rounded-full bg-[radial-gradient(circle,rgba(192,132,252,0.34)_0%,transparent_66%)] dark:bg-[radial-gradient(circle,rgba(147,51,234,0.24)_0%,transparent_66%)] will-change-transform"
        />

        <motion.div
          animate={{
            x: [0, -24, 18, 0],
            y: [0, -20, 14, 0],
            scale: [1, 1.06, 0.96, 1],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-12 -right-32 w-[600px] h-[600px] md:w-[800px] md:h-[800px] rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.32)_0%,transparent_66%)] dark:bg-[radial-gradient(circle,rgba(124,58,237,0.22)_0%,transparent_66%)] will-change-transform"
        />

        {/* Cursor-Reactive Soft Aura */}
        {canParallax && (
          <motion.div
            className="absolute inset-0"
            style={{ background: cursorAura }}
          />
        )}
      </div>

      {/* === 3. SPLIT LAYOUT CONTENT === */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-6 md:pl-10 md:pr-20 lg:pr-24 2xl:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT COLUMN: STRUCTURED TYPOGRAPHY + DISCIPLINE TAGS + ACTIONS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            {/* Status / Eyebrow Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/85 dark:bg-zinc-900/80 border border-purple-200/80 dark:border-white/15 shadow-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[11px] font-mono font-medium tracking-[0.25em] text-purple-700 dark:text-purple-300 uppercase">
                Portfolio • 2027
              </span>
            </div>

            {/* Clean Display Name */}
            <h1 className="text-[3.5rem] sm:text-[4rem] md:text-7xl xl:text-[5rem] font-bold leading-[1.01] tracking-tight text-zinc-900 dark:text-white mb-7">
              Fatih
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-900 via-purple-700 to-violet-500 dark:from-white dark:via-purple-200 dark:to-purple-400">
                Adriansyah
              </span>
            </h1>

            {/* Compact 3-Discipline Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mb-8">
              {heroDisciplines.map((item) => {
                const Icon = item.icon;
                return (
                  <span
                    key={item.label}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-purple-50/90 dark:bg-white/[0.06] border border-purple-200/70 dark:border-white/10 text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    <Icon
                      size={13}
                      className="text-purple-600 dark:text-purple-400"
                    />
                    {item.label}
                  </span>
                );
              })}
            </div>

            {/* Clean Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
              <button
                type="button"
                onClick={handleExploreClick}
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-black hover:bg-purple-600 dark:hover:bg-purple-400 dark:hover:text-black text-xs font-mono font-bold tracking-widest uppercase shadow-[0_10px_28px_rgba(124,58,237,0.2)] dark:shadow-[0_0_24px_rgba(255,255,255,0.16)] transition-all duration-300 cursor-pointer"
              >
                <span>Explore Works</span>
                <ArrowDown
                  size={15}
                  className="group-hover:translate-y-0.5 transition-transform"
                />
              </button>

              <Link
                href="/gallery"
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/85 dark:bg-zinc-900/75 border border-purple-200/80 dark:border-white/15 hover:border-purple-500 dark:hover:border-purple-400 text-zinc-800 dark:text-zinc-200 text-xs font-mono font-semibold tracking-widest uppercase shadow-sm transition-all duration-300"
              >
                <span>View Gallery</span>
                <ArrowUpRight
                  size={15}
                  className="text-purple-600 dark:text-purple-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </Link>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: LAYERED CAMERA VIEWFINDER PORTRAIT WITH DEPTH PARALLAX */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[320px] sm:max-w-[355px] lg:max-w-[385px]">
              {/* TILTED LAYERED GLASS BACKING CARD */}
              <motion.div
                aria-hidden="true"
                style={{ x: backCardX, y: backCardY }}
                className="absolute inset-0 rounded-[2rem] -rotate-3 scale-[0.98] bg-gradient-to-br from-purple-200/80 via-violet-100/70 to-fuchsia-100/60 dark:from-purple-900/40 dark:via-violet-950/50 dark:to-zinc-900/70 border border-purple-300/60 dark:border-purple-500/25 shadow-[0_20px_50px_rgba(124,58,237,0.12)] -z-10 will-change-transform"
              />

              {/* MAIN VIEWFINDER PORTRAIT FRAME */}
              <motion.div
                style={{ x: smoothOffsetX, y: smoothOffsetY }}
                className="relative aspect-[4/5] rounded-[2rem] p-2.5 bg-white/85 dark:bg-zinc-900/80 border border-purple-200/80 dark:border-white/15 shadow-[0_24px_60px_rgba(124,58,237,0.16)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.65)] transition-colors duration-300 will-change-transform"
              >
                <div className="relative w-full h-full rounded-[1.5rem] overflow-hidden bg-gradient-to-b from-purple-100/80 via-white to-purple-50 dark:from-purple-950/50 dark:via-zinc-900 dark:to-zinc-950 border border-purple-100 dark:border-white/10">
                  {HERO_PORTRAIT_SRC ? (
                    <Image
                      src={HERO_PORTRAIT_SRC}
                      alt="Fatih Adriansyah Portrait"
                      fill
                      priority
                      draggable={false}
                      sizes="(max-width: 1024px) 360px, 400px"
                      className="object-cover object-[50%_20%] scale-[1.14] select-none"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-end pt-10 px-6 relative">
                      <div className="w-24 h-24 rounded-full bg-purple-300/60 flex items-center justify-center mb-3">
                        <User size={40} className="text-purple-700" />
                      </div>
                    </div>
                  )}

                  {/* Camera Viewfinder Corner Brackets */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-4 z-10"
                  >
                    <span className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-purple-600/60 dark:border-purple-400/70 rounded-tl-md" />
                    <span className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-purple-600/60 dark:border-purple-400/70 rounded-tr-md" />
                    <span className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-purple-600/60 dark:border-purple-400/70 rounded-bl-md" />
                    <span className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-purple-600/60 dark:border-purple-400/70 rounded-br-md" />
                  </div>

                  {/* Top HUD Pill Inside Viewfinder */}
                  <div className="pointer-events-none absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 border border-white/15 text-[10px] font-mono uppercase tracking-widest text-white">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
                    REC • 2026
                  </div>

                  {/* Soft Bottom Scrim Blend */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-purple-950/25 dark:from-black/55 to-transparent"
                  />
                </div>
              </motion.div>

              {/* FLOATING GLASS CHIP 1 (TOP-RIGHT) */}
              <motion.div
                style={{ x: badge1X, y: badge1Y }}
                className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl backdrop-blur-xl bg-white/85 dark:bg-zinc-900/85 border border-purple-200/80 dark:border-white/15 shadow-[0_12px_30px_rgba(88,28,135,0.14)] dark:shadow-[0_12px_30px_rgba(0,0,0,0.6)] absolute -top-3 -right-4 z-20 will-change-transform"
              >
                <span className="p-1.5 rounded-lg bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-300">
                  <Aperture size={14} />
                </span>
                <div className="leading-tight">
                  <p className="text-[11px] font-bold text-zinc-900 dark:text-white">
                    Sony A6400
                  </p>
                  <p className="text-[9px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Primary Gear
                  </p>
                </div>
              </motion.div>

              {/* FLOATING GLASS CHIP 2 (BOTTOM-LEFT) */}
              <motion.div
                style={{ x: badge2X, y: badge2Y }}
                className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl backdrop-blur-xl bg-white/85 dark:bg-zinc-900/85 border border-purple-200/80 dark:border-white/15 shadow-[0_12px_30px_rgba(88,28,135,0.14)] dark:shadow-[0_12px_30px_rgba(0,0,0,0.6)] absolute -bottom-3 -left-5 z-20 will-change-transform"
              >
                <span className="p-1.5 rounded-lg bg-purple-600 text-white">
                  <Sparkles size={13} />
                </span>
                <div className="leading-tight">
                  <p className="text-[11px] font-bold text-zinc-900 dark:text-white">
                    Junior Creative Worker
                  </p>
                  <p className="text-[9px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Jakarta, IDN
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[11px] font-mono tracking-[0.28em] text-zinc-400 dark:text-zinc-500 pointer-events-none">
        <span>SCROLL TO EXPLORE</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-5 bg-gradient-to-b from-purple-500 to-transparent"
        />
      </div>
    </section>
  );
}
