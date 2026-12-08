'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Camera,
  PenTool,
  Clapperboard,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import TiltSpotlightCard from '@/components/TiltSpotlightCard';

const skills = [
  {
    index: '01',
    shortLabel: 'Photo',
    title: 'Photography',
    role: '2 YEARS OF EXPERIENCE',
    description: 'Capturing meaningful moments through event documentation, portraits, street photography, and creative visual storytelling.',
    icon: Camera,
    spotlight: 'rgba(168, 85, 247, 0.20)',
    activeBorder: 'border-purple-400/75 dark:border-purple-400/50',
    activeShadow: 'shadow-[0_16px_40px_rgba(147,51,234,0.16)] dark:shadow-[0_16px_40px_rgba(147,51,234,0.22)]',
    activeTitle: 'text-purple-700 dark:text-purple-300',
    activeIconBg:
      'bg-purple-600 border-purple-600 text-white dark:bg-purple-500/25 dark:border-purple-400/40 dark:text-purple-300',
    accentText:
      'text-zinc-900 dark:text-white group-hover:text-purple-700 dark:group-hover:text-purple-300',
    iconBg:
      'bg-purple-50 dark:bg-zinc-800/70 border-purple-200/70 dark:border-white/10 text-purple-700 dark:text-zinc-200 group-hover:bg-purple-600 group-hover:text-white dark:group-hover:bg-purple-500/20 dark:group-hover:text-purple-300',
    glowBar: 'from-purple-600 to-fuchsia-400',
  },
  {
    index: '02',
    shortLabel: 'Design',
    title: 'Graphic Design',
    role: '2 YEARS OF EXPERIENCE',
    description:
      'Transforming ideas into engaging visuals through social media design, promotional materials, and editorial layouts.',
    icon: PenTool,
    spotlight: 'rgba(236, 72, 153, 0.18)',
    activeBorder: 'border-pink-400/75 dark:border-pink-400/50',
    activeShadow: 'shadow-[0_16px_40px_rgba(236,72,153,0.16)] dark:shadow-[0_16px_40px_rgba(236,72,153,0.22)]',
    activeTitle: 'text-pink-600 dark:text-pink-300',
    activeIconBg:
      'bg-pink-600 border-pink-600 text-white dark:bg-pink-500/25 dark:border-pink-400/40 dark:text-pink-300',
    accentText:
      'text-zinc-900 dark:text-white group-hover:text-pink-600 dark:group-hover:text-pink-300',
    iconBg:
      'bg-pink-50 dark:bg-zinc-800/70 border-pink-200/70 dark:border-white/10 text-pink-600 dark:text-zinc-200 group-hover:bg-pink-600 group-hover:text-white dark:group-hover:bg-pink-500/20 dark:group-hover:text-pink-300',
    glowBar: 'from-pink-500 to-rose-400',
  },
  {
    index: '03',
    shortLabel: 'Video',
    title: 'Video Editing',
    role: '1 YEARS OF EXPERIENCE',
    description: 'Editing short-form videos using CapCut for social media.',
    icon: Clapperboard,
    spotlight: 'rgba(59, 130, 246, 0.18)',
    activeBorder: 'border-blue-400/75 dark:border-blue-400/50',
    activeShadow: 'shadow-[0_16px_40px_rgba(59,130,246,0.16)] dark:shadow-[0_16px_40px_rgba(59,130,246,0.22)]',
    activeTitle: 'text-blue-600 dark:text-blue-300',
    activeIconBg:
      'bg-blue-600 border-blue-600 text-white dark:bg-blue-500/25 dark:border-blue-400/40 dark:text-blue-300',
    accentText:
      'text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-300',
    iconBg:
      'bg-blue-50 dark:bg-zinc-800/70 border-blue-200/70 dark:border-white/10 text-blue-600 dark:text-zinc-200 group-hover:bg-blue-600 group-hover:text-white dark:group-hover:bg-blue-500/20 dark:group-hover:text-blue-300',
    glowBar: 'from-blue-500 to-cyan-400',
  },
];

export default function SkillsGrid() {
  return (
    <section className="w-full px-6 md:pl-10 md:pr-20 lg:pr-24 2xl:px-10 py-20 md:py-36 bg-[#FAF8FF] dark:bg-black text-zinc-900 dark:text-white relative z-10 overflow-hidden transition-colors duration-500">
      {/* Soft Purple Ambient Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 w-[580px] h-[440px] rounded-full bg-[radial-gradient(circle,rgba(192,132,252,0.24)_0%,transparent_68%)] dark:bg-[radial-gradient(circle,rgba(147,51,234,0.14)_0%,transparent_68%)]"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-5 md:gap-6"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-purple-600 dark:bg-purple-500" />
              <span className="text-purple-600 dark:text-purple-400 font-mono text-xs tracking-[0.25em] uppercase">
                Creative Expertise
              </span>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">
              What <span className="text-zinc-400 dark:text-zinc-600">I Do</span>
            </h2>
          </div>

          <p className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base max-w-sm font-light leading-relaxed">
            Exploring creativity through photography, visual design, and digital storytelling.
          </p>
        </motion.div>

        {/* Mobile 3D Swipeable Card Stack */}
        <MobileSkillsDeck />

        {/* Desktop 3-Column Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6">
          {skills.map((skill, idx) => {
            const Icon = skill.icon;
            return (
              <TiltSpotlightCard
                key={skill.title}
                spotlightColor={skill.spotlight}
                maxTilt={6}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="p-7 md:p-8 min-h-[280px] rounded-3xl"
              >
                <div className="flex flex-col h-full justify-between">
                  <div className="flex justify-between items-start gap-4">
                    <div
                      className={`p-3.5 border rounded-2xl transition-all duration-300 group-hover:scale-110 ${skill.iconBg}`}
                    >
                      <Icon size={28} strokeWidth={1.75} />
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <span className="font-mono text-xs text-zinc-400 dark:text-zinc-600">
                        {skill.index}
                      </span>
                      <span className="text-[11px] font-mono text-zinc-600 dark:text-zinc-400 border border-purple-200/80 dark:border-white/10 bg-purple-50/80 dark:bg-black/40 px-3 py-1 rounded-full uppercase tracking-wider">
                        {skill.role}
                      </span>
                    </div>
                  </div>

                  <div className="mt-10">
                    <h3
                      className={`text-2xl md:text-3xl font-bold mb-3 tracking-tight transition-colors duration-300 ${skill.accentText}`}
                    >
                      {skill.title}
                    </h3>
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                      {skill.description}
                    </p>
                    <div
                      className={`mt-6 h-[2px] w-10 bg-gradient-to-r ${skill.glowBar} rounded-full opacity-50 group-hover:w-full group-hover:opacity-100 transition-all duration-500 ease-out`}
                    />
                  </div>
                </div>
              </TiltSpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function MobileSkillsDeck() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % skills.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + skills.length) % skills.length);
  };

  return (
    <div className="md:hidden">
      {/* Interactive Pill Selector + Controls */}
      <div className="flex items-center justify-between gap-2 mb-5">
        <div className="inline-flex items-center gap-1 p-1 rounded-full bg-purple-100/80 dark:bg-zinc-900/90 border border-purple-200/70 dark:border-white/10">
          {skills.map((skill, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={skill.index}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`relative whitespace-nowrap px-2.5 py-1.5 rounded-full text-[11px] font-mono tracking-wide uppercase transition-colors z-10 cursor-pointer ${
                  isActive
                    ? 'text-white dark:text-black font-semibold'
                    : 'text-zinc-600 dark:text-zinc-400'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobileSkillActivePill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-purple-600 dark:bg-white -z-10 shadow-[0_4px_14px_rgba(147,51,234,0.3)]"
                  />
                )}
                {skill.index} {skill.shortLabel}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous expertise"
            className="w-8 h-8 rounded-full flex items-center justify-center border border-purple-200/80 dark:border-white/10 bg-white/90 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 active:scale-90 transition-transform cursor-pointer"
          >
            <ChevronLeft size={15} />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next expertise"
            className="w-8 h-8 rounded-full flex items-center justify-center border border-purple-200/80 dark:border-white/10 bg-white/90 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 active:scale-90 transition-transform cursor-pointer"
          >
            <ChevronRight size={15} />
          </button>
        </div>
      </div>

      {/* 3D Stacked Deck */}
      <div className="relative h-[320px] w-full">
        {skills.map((skill, idx) => {
          const offset = (idx - activeIndex + skills.length) % skills.length;
          const isFront = offset === 0;
          const Icon = skill.icon;

          const stackPose =
            offset === 0
              ? { y: 0, scale: 1, rotate: 0, opacity: 1 }
              : offset === 1
                ? { y: 16, scale: 0.94, rotate: 1.8, opacity: 0.9 }
                : { y: 30, scale: 0.88, rotate: -1.8, opacity: 0.72 };

          return (
            <motion.div
              key={skill.title}
              style={{ zIndex: skills.length - offset, transformOrigin: 'center bottom' }}
              initial={false}
              animate={stackPose}
              transition={{ type: 'spring', stiffness: 320, damping: 28, mass: 0.85 }}
              drag={isFront ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.42}
              whileDrag={{ scale: 0.985 }}
              onDragEnd={(_, info) => {
                if (!isFront) return;
                if (info.offset.x < -45 || info.velocity.x < -300) {
                  handleNext();
                } else if (info.offset.x > 45 || info.velocity.x > 300) {
                  handlePrev();
                }
              }}
              onClick={() => {
                if (!isFront) setActiveIndex(idx);
              }}
              className={`absolute inset-x-0 top-0 h-[268px] rounded-3xl p-6 overflow-hidden bg-white dark:bg-zinc-900 border transition-colors duration-300 touch-pan-y select-none ${
                isFront
                  ? `${skill.activeBorder} ${skill.activeShadow} cursor-grab active:cursor-grabbing`
                  : 'border-purple-200/60 dark:border-white/10 shadow-[0_8px_22px_rgba(88,28,135,0.06)] dark:shadow-none cursor-pointer'
              }`}
            >
              {/* Active Ambient Wash (simulates hover glow on touch) */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                  isFront ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  background: `radial-gradient(320px circle at 18% 12%, ${skill.spotlight}, transparent 72%)`,
                }}
              />

              <div className="relative z-10 flex flex-col justify-between h-full">
                <div className="flex justify-between items-start gap-4">
                  <div
                    className={`p-3 border rounded-2xl transition-all duration-300 ${
                      isFront ? `${skill.activeIconBg} scale-105` : skill.iconBg
                    }`}
                  >
                    <Icon size={25} strokeWidth={1.75} />
                  </div>

                  <div className="flex flex-col items-end gap-1.5">
                    <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
                      {skill.index} / 0{skills.length}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-600 dark:text-zinc-400 border border-purple-200/80 dark:border-white/10 bg-purple-50/80 dark:bg-black/40 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      {skill.role}
                    </span>
                  </div>
                </div>

                <div className="mt-7">
                  <h3
                    className={`text-2xl font-bold mb-2 tracking-tight transition-colors duration-300 ${
                      isFront ? skill.activeTitle : 'text-zinc-900 dark:text-white'
                    }`}
                  >
                    {skill.title}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                    {skill.description}
                  </p>
                  <div
                    className={`mt-5 h-[2.5px] bg-gradient-to-r ${skill.glowBar} rounded-full transition-all duration-500 ease-out ${
                      isFront ? 'w-full opacity-100' : 'w-10 opacity-30'
                    }`}
                  />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Swipe Hint */}
      <p className="mt-2 text-center font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400 dark:text-zinc-500">
        Swipe card or tap to switch
      </p>
    </div>
  );
}
