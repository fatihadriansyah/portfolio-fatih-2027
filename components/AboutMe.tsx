'use client';

import { useState, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from 'framer-motion';
import InteractiveLanyard from '@/components/InteractiveLanyard';

export default function AboutMe() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.3 });
  const smoothY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.3 });

  const maskPosition = useMotionTemplate`calc(${smoothX}px - 190px) calc(${smoothY}px - 190px)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleTapToggle = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsHovered((prev) => !prev);
    }
  };

  const bioText =
    'A proactive and creative Informatics Engineering student at Jakarta Global University with a strong foundation in photography, graphic design, and event management. Proven ability to lead teams and manage projects from concept to execution through extensive experience in university committees and as a volunteer for national-scale events. Eager to apply technical knowledge and creative skills in a challenging internship or project-based role that bridges technology and creative media';

  return (
    <section className="w-full bg-white dark:bg-black py-28 md:py-36 px-6 md:pl-10 md:pr-20 lg:pr-24 2xl:px-10 relative overflow-hidden transition-colors duration-500">
      {/* Subtle Ambient Accent (zero blur filter cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[540px] h-[540px] rounded-full bg-[radial-gradient(circle,rgba(192,132,252,0.22)_0%,transparent_68%)] dark:bg-[radial-gradient(circle,rgba(147,51,234,0.14)_0%,transparent_68%)]"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT: HOVER-TO-ILLUMINATE BIO + STATS */}
          <div className="lg:col-span-7">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-8 bg-purple-600 dark:bg-purple-500" />
              <h2 className="text-purple-600 dark:text-purple-400 font-mono text-xs tracking-[0.25em] uppercase">
                About Me
              </h2>
            </div>

            <div
              ref={containerRef}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onMouseMove={handleMouseMove}
              onClick={handleTapToggle}
              className="relative cursor-default"
            >
              {/* LAYER 1: MUTED BASE TEXT (Light: soft gray / Dark: deep zinc) */}
              <p className="text-xl sm:text-2xl md:text-[1.75rem] font-bold leading-snug text-zinc-400/75 dark:text-zinc-800 select-none transition-colors duration-500">
                {bioText}
              </p>

              {/* LAYER 2: ILLUMINATED TEXT (Light: crisp charcoal + purple / Dark: white + purple) */}
              <motion.div
                className="absolute inset-0 w-full h-full pointer-events-none"
                style={{
                  maskImage:
                    'radial-gradient(circle, black 32%, transparent 72%)',
                  WebkitMaskImage:
                    'radial-gradient(circle, black 32%, transparent 72%)',
                  maskRepeat: 'no-repeat',
                  WebkitMaskRepeat: 'no-repeat',
                  maskSize: '380px 380px',
                  WebkitMaskSize: '380px 380px',
                  maskPosition,
                  WebkitMaskPosition: maskPosition,
                }}
                animate={{ opacity: isHovered ? 1 : 0 }}
                transition={{ duration: 0.25 }}
              >
                <p className="text-xl sm:text-2xl md:text-[1.75rem] font-bold leading-snug text-zinc-900 dark:text-white">
                  A{' '}
                  <span className="text-purple-600 dark:text-purple-400">
                    proactive and creative
                  </span>{' '}
                  Informatics Engineering student at Jakarta Global University
                  with a strong foundation in{' '}
                  <span className="text-purple-600 dark:text-purple-400">
                    photography
                  </span>
                  ,{' '}
                  <span className="text-purple-600 dark:text-purple-400">
                    graphic design
                  </span>
                  , and{' '}
                  <span className="text-purple-600 dark:text-purple-400">
                    event management
                  </span>
                  . Proven ability to lead teams and manage projects from
                  concept to execution through extensive experience in
                  university committees and as a volunteer for national-scale
                  events. Eager to apply technical knowledge and creative skills
                  in a challenging internship or project-based role that bridges
                  technology and creative media
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 1 }}
                animate={{ opacity: isHovered ? 0 : 1 }}
                transition={{ duration: 0.35 }}
                className="mt-5 text-zinc-400 dark:text-zinc-600 text-[11px] font-mono tracking-[0.2em] uppercase"
              >
                ( Hover to illuminate )
              </motion.div>
            </div>

            {/* STATS ROW */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-12 border-t border-zinc-200 dark:border-white/10 pt-8">
              <StatItem label="Years Exp." value="01+" />
              <StatItem label="Volunteers" value="20+" />
              <StatItem label="Photos Taken" value="30k+" />
              <StatItem label="Matcha/Day" value="∞" />
            </div>
          </div>

          {/* RIGHT: INTERACTIVE PHYSICS LANYARD */}
          <div className="lg:col-span-5 flex justify-center">
            <InteractiveLanyard />
          </div>
        </div>
      </div>
    </section>
  );
}

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <h4 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white mb-1 transition-colors">
        {value}
      </h4>
      <p className="text-zinc-500 dark:text-zinc-500 text-[11px] font-mono uppercase tracking-wider">
        {label}
      </p>
    </div>
  );
}
