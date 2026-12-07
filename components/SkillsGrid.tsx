'use client';

import { motion } from 'framer-motion';
import { Camera, PenTool, Clapperboard } from 'lucide-react';
import TiltSpotlightCard from '@/components/TiltSpotlightCard';

const skills = [
  {
    index: '01',
    title: 'Photography',
    role: '2 YEARS OF EXPERIENCE',
    description: 'Capturing meaningful moments through event documentation, portraits, street photography, and creative visual storytelling.',
    icon: Camera,
    spotlight: 'rgba(168, 85, 247, 0.20)',
    accentText:
      'text-zinc-900 dark:text-white group-hover:text-purple-700 dark:group-hover:text-purple-300',
    iconBg:
      'bg-purple-50 dark:bg-zinc-800/70 border-purple-200/70 dark:border-white/10 text-purple-700 dark:text-zinc-200 group-hover:bg-purple-600 group-hover:text-white dark:group-hover:bg-purple-500/20 dark:group-hover:text-purple-300',
    glowBar: 'from-purple-600 to-fuchsia-400',
  },
  {
    index: '02',
    title: 'Graphic Design',
    role: '2 YEARS OF EXPERIENCE',
    description:
      'Transforming ideas into engaging visuals through social media design, promotional materials, and editorial layouts.',
    icon: PenTool,
    spotlight: 'rgba(236, 72, 153, 0.18)',
    accentText:
      'text-zinc-900 dark:text-white group-hover:text-pink-600 dark:group-hover:text-pink-300',
    iconBg:
      'bg-pink-50 dark:bg-zinc-800/70 border-pink-200/70 dark:border-white/10 text-pink-600 dark:text-zinc-200 group-hover:bg-pink-600 group-hover:text-white dark:group-hover:bg-pink-500/20 dark:group-hover:text-pink-300',
    glowBar: 'from-pink-500 to-rose-400',
  },
  {
    index: '03',
    title: 'Video Editing',
    role: '1 YEARS OF EXPERIENCE',
    description: 'Editing short-form videos using CapCut for social media.',
    icon: Clapperboard,
    spotlight: 'rgba(59, 130, 246, 0.18)',
    accentText:
      'text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-300',
    iconBg:
      'bg-blue-50 dark:bg-zinc-800/70 border-blue-200/70 dark:border-white/10 text-blue-600 dark:text-zinc-200 group-hover:bg-blue-600 group-hover:text-white dark:group-hover:bg-blue-500/20 dark:group-hover:text-blue-300',
    glowBar: 'from-blue-500 to-cyan-400',
  },
];

export default function SkillsGrid() {
  return (
    <section className="w-full px-6 md:pl-10 md:pr-20 lg:pr-24 2xl:px-10 py-28 md:py-36 bg-[#FAF8FF] dark:bg-black text-zinc-900 dark:text-white relative z-10 overflow-hidden transition-colors duration-500">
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
          className="mb-16 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6"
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
