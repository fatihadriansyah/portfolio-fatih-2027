'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  motion,
  animate,
  useInView,
  useMotionValue,
} from 'framer-motion';
import TiltSpotlightCard from '@/components/TiltSpotlightCard';

interface SoftwareItem {
  id: string;
  name: string;
  percent: number;
  spotlight: string;
  barGradient: string;
  accentText: string;
}

const softwares: SoftwareItem[] = [
  {
    id: 'lightroom',
    name: 'Adobe Lightroom',
    percent: 95,
    spotlight: 'rgba(49, 168, 255, 0.16)',
    barGradient: 'from-sky-500 to-blue-600 dark:from-sky-400 dark:to-blue-500',
    accentText:
      'text-zinc-900 dark:text-zinc-200 group-hover:text-sky-600 dark:group-hover:text-sky-300',
  },
  {
    id: 'photoshop',
    name: 'Adobe Photoshop',
    percent: 85,
    spotlight: 'rgba(56, 189, 248, 0.16)',
    barGradient:
      'from-blue-500 to-cyan-500 dark:from-blue-400 dark:to-cyan-400',
    accentText:
      'text-zinc-900 dark:text-zinc-200 group-hover:text-blue-600 dark:group-hover:text-blue-300',
  },
  {
    id: 'figma',
    name: 'Figma',
    percent: 97,
    spotlight: 'rgba(168, 85, 247, 0.18)',
    barGradient:
      'from-purple-600 via-pink-500 to-emerald-500 dark:from-purple-400 dark:via-pink-400 dark:to-emerald-400',
    accentText:
      'text-zinc-900 dark:text-zinc-200 group-hover:text-purple-600 dark:group-hover:text-purple-300',
  },
  {
    id: 'capcut',
    name: 'CapCut',
    percent: 92,
    spotlight: 'rgba(147, 51, 234, 0.14)',
    barGradient:
      'from-zinc-700 to-purple-600 dark:from-zinc-200 dark:to-purple-400',
    accentText:
      'text-zinc-900 dark:text-zinc-200 group-hover:text-purple-700 dark:group-hover:text-white',
  },
  {
    id: 'affinity',
    name: 'Affinity by Canva',
    percent: 90,
    spotlight: 'rgba(16, 185, 129, 0.16)',
    barGradient:
      'from-teal-500 to-sky-500 dark:from-teal-400 dark:to-sky-400',
    accentText:
      'text-zinc-900 dark:text-zinc-200 group-hover:text-teal-600 dark:group-hover:text-teal-300',
  },
  {
    id: 'canva',
    name: 'Canva',
    percent: 92,
    spotlight: 'rgba(6, 182, 212, 0.18)',
    barGradient:
      'from-cyan-500 to-violet-600 dark:from-cyan-400 dark:to-violet-500',
    accentText:
      'text-zinc-900 dark:text-zinc-200 group-hover:text-cyan-600 dark:group-hover:text-cyan-300',
  },
  {
    id: 'indesign',
    name: 'Adobe InDesign',
    percent: 75,
    spotlight: 'rgba(244, 63, 94, 0.16)',
    barGradient:
      'from-rose-600 to-pink-500 dark:from-rose-500 dark:to-pink-400',
    accentText:
      'text-zinc-900 dark:text-zinc-200 group-hover:text-rose-600 dark:group-hover:text-rose-300',
  },
];

export default function SoftwareSkills() {
  return (
    <section className="w-full bg-[#FAF8FF] dark:bg-black text-zinc-900 dark:text-white relative z-10 py-28 md:py-36 overflow-hidden transition-colors duration-500">
      {/* Soft Ambient Purple Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 w-[560px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(192,132,252,0.22)_0%,transparent_68%)] dark:bg-[radial-gradient(circle,rgba(147,51,234,0.14)_0%,transparent_68%)]"
      />

      <div className="max-w-6xl mx-auto px-6 md:pl-10 md:pr-20 lg:pr-24 2xl:px-10 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 md:mb-20 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-purple-200/70 dark:border-white/10 pb-8 gap-6"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-purple-600 dark:bg-purple-500" />
              <span className="text-purple-600 dark:text-purple-400 font-mono text-xs tracking-[0.25em] uppercase">
                CREATIVE TOOLKIT
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-3 text-zinc-900 dark:text-white">
              Tools <span className="text-zinc-400 dark:text-zinc-600">I Use</span>
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-md font-light text-sm md:text-base">
              The creative tools I use for photo editing, graphic design, and video production.
            </p>
          </div>
          <div className="text-purple-600/80 dark:text-purple-400/70 font-mono text-xs tracking-widest uppercase">
            {`// 0${softwares.length} CREATIVE TOOLS`}
          </div>
        </motion.div>

        {/* Balanced 2-Per-Row Layout */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-5">
          {softwares.map((tech, index) => (
            <SoftwareCard key={tech.id} tech={tech} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SoftwareCard({
  tech,
  index,
}: {
  tech: SoftwareItem;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.3 });
  const countMotion = useMotionValue(0);
  const [displayCount, setDisplayCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(countMotion, tech.percent, {
      duration: 1.2,
      delay: index * 0.06,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplayCount(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, tech.percent, index, countMotion]);

  return (
    <div
      ref={cardRef}
      className="w-[calc(50%-0.375rem)] sm:w-[calc(50%-0.625rem)]"
    >
      <TiltSpotlightCard
        maxTilt={5}
        spotlightColor={tech.spotlight}
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.5,
          delay: index * 0.06,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="px-4 py-5 sm:px-7 sm:py-8 h-full"
      >
        <div className="flex flex-col h-full justify-between gap-5 sm:gap-7">
          {/* Icon & Name */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            <div className="shrink-0 scale-90 sm:scale-100 origin-left transition-transform duration-300 group-hover:scale-105 sm:group-hover:scale-110">
              <SoftwareIcon id={tech.id} />
            </div>
            <div className="min-w-0">
              <h3
                className={`text-sm sm:text-xl font-bold transition-colors duration-300 tracking-tight leading-snug ${tech.accentText}`}
              >
                {tech.name}
              </h3>
              <span className="text-[10px] sm:text-[11px] font-mono text-zinc-500 uppercase tracking-wider">
                Proficiency
              </span>
            </div>
          </div>

          {/* Smooth Progress Bar + Percentage */}
          <div className="w-full">
            <div className="flex justify-between items-baseline mb-2 sm:mb-2.5">
              <span className="text-[10px] sm:text-[11px] text-zinc-500 font-mono tracking-widest uppercase group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors">
                Mastery
              </span>
              <span className="text-lg sm:text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white tabular-nums tracking-tight">
                {displayCount}
                <span className="text-sm font-mono text-zinc-400 dark:text-zinc-500 ml-0.5">
                  %
                </span>
              </span>
            </div>

            <div className="relative h-2 w-full bg-purple-100/90 dark:bg-zinc-800/90 rounded-full overflow-hidden border border-purple-200/60 dark:border-white/5">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={
                  isInView
                    ? { scaleX: tech.percent / 100 }
                    : { scaleX: 0 }
                }
                transition={{
                  duration: 1.2,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative h-full w-full origin-left rounded-full bg-gradient-to-r ${tech.barGradient} will-change-transform`}
              >
                <span
                  aria-hidden="true"
                  className="animate-shimmer absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </TiltSpotlightCard>
    </div>
  );
}

function SoftwareIcon({ id }: { id: string }) {
  switch (id) {
    case 'lightroom':
      return (
        <svg viewBox="0 0 40 40" className="w-11 h-11" aria-hidden="true">
          <rect
            x="1"
            y="1"
            width="38"
            height="38"
            rx="9"
            fill="#001E36"
            stroke="#31A8FF"
            strokeWidth="1.5"
          />
          <text
            x="20"
            y="25.5"
            textAnchor="middle"
            fill="#31A8FF"
            fontSize="15.5"
            fontWeight="700"
            fontFamily="system-ui, sans-serif"
          >
            Lr
          </text>
        </svg>
      );
    case 'photoshop':
      return (
        <svg viewBox="0 0 40 40" className="w-11 h-11" aria-hidden="true">
          <rect
            x="1"
            y="1"
            width="38"
            height="38"
            rx="9"
            fill="#001E36"
            stroke="#31A8FF"
            strokeWidth="1.5"
          />
          <text
            x="20"
            y="25.5"
            textAnchor="middle"
            fill="#31A8FF"
            fontSize="15.5"
            fontWeight="700"
            fontFamily="system-ui, sans-serif"
          >
            Ps
          </text>
        </svg>
      );
    case 'indesign':
      return (
        <svg viewBox="0 0 40 40" className="w-11 h-11" aria-hidden="true">
          <rect
            x="1"
            y="1"
            width="38"
            height="38"
            rx="9"
            fill="#49021F"
            stroke="#FF3366"
            strokeWidth="1.5"
          />
          <text
            x="20"
            y="25.5"
            textAnchor="middle"
            fill="#FF3366"
            fontSize="15.5"
            fontWeight="700"
            fontFamily="system-ui, sans-serif"
          >
            Id
          </text>
        </svg>
      );
    case 'figma':
      return (
        <svg viewBox="0 0 40 40" className="w-11 h-11" aria-hidden="true">
          <rect
            x="1"
            y="1"
            width="38"
            height="38"
            rx="9"
            fill="#141418"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1.2"
          />
          <g transform="translate(12.5, 8) scale(0.95)">
            <path d="M4 0h4v8H4a4 4 0 0 1 0-8z" fill="#F24E1E" />
            <path d="M8 0h4a4 4 0 0 1 0 8H8V0z" fill="#FF7262" />
            <path d="M8 8h4a4 4 0 1 1-4 4V8z" fill="#1ABCFE" />
            <path d="M0 12a4 4 0 0 1 4-4h4v8H4a4 4 0 0 1-4-4z" fill="#A259FF" />
            <path d="M0 20a4 4 0 0 1 4-4h4v4a4 4 0 0 1-8 0z" fill="#0ACF83" />
          </g>
        </svg>
      );
    case 'capcut':
      return (
        <div
          aria-hidden="true"
          className="relative w-11 h-11 rounded-[10px] overflow-hidden bg-white border border-zinc-200/80 dark:border-white/15 shrink-0"
        >
          <Image
            src="/tools/capcut.jpg"
            alt=""
            fill
            sizes="44px"
            className="object-cover scale-[1.28]"
          />
        </div>
      );
    case 'affinity':
      return (
        <div
          aria-hidden="true"
          className="relative w-11 h-11 rounded-[10px] overflow-hidden bg-[#B5F779] border border-black/5 dark:border-white/10 shrink-0"
        >
          <Image
            src="/tools/affinity.webp"
            alt=""
            fill
            sizes="44px"
            className="object-cover scale-[1.16]"
          />
        </div>
      );
    case 'canva':
    default:
      return (
        <div
          aria-hidden="true"
          className="relative w-11 h-11 rounded-[10px] overflow-hidden border border-purple-200/40 dark:border-white/10 shrink-0"
        >
          <Image
            src="/tools/canva.png"
            alt=""
            fill
            sizes="44px"
            className="object-cover"
          />
        </div>
      );
  }
}
