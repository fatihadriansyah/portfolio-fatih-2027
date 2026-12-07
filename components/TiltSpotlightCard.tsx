'use client';

import { useRef, useSyncExternalStore, ReactNode } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  HTMLMotionProps,
} from 'framer-motion';

interface TiltSpotlightCardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  maxTilt?: number;
}

const subscribeTiltSupport = (callback: () => void) => {
  const pointerMq = window.matchMedia('(pointer: fine)');
  const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  pointerMq.addEventListener('change', callback);
  motionMq.addEventListener('change', callback);
  return () => {
    pointerMq.removeEventListener('change', callback);
    motionMq.removeEventListener('change', callback);
  };
};

const getTiltSupportSnapshot = () =>
  window.matchMedia('(pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const getServerSnapshot = () => false;

/**
 * Interactive card with GPU-accelerated 3D tilt and cursor-following spotlight.
 * Styled for both Light Mode (soft porcelain glass) and Dark Mode (obsidian glass).
 */
export default function TiltSpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(168, 85, 247, 0.16)',
  maxTilt = 6,
  ...motionProps
}: TiltSpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const canTilt = useSyncExternalStore(
    subscribeTiltSupport,
    getTiltSupportSnapshot,
    getServerSnapshot
  );

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 24, mass: 0.45 };
  const rotateX = useSpring(rawRotateX, springConfig);
  const rotateY = useSpring(rawRotateY, springConfig);

  const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;
  const borderGlow = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(168, 85, 247, 0.28), transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    mouseX.set(x);
    mouseY.set(y);

    if (canTilt && rect.width > 0 && rect.height > 0) {
      const normalizedX = (x / rect.width) * 2 - 1;
      const normalizedY = (y / rect.height) * 2 - 1;
      rawRotateX.set(-normalizedY * maxTilt);
      rawRotateY.set(normalizedX * maxTilt);
    }
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformPerspective: 1000,
        rotateX: canTilt ? rotateX : 0,
        rotateY: canTilt ? rotateY : 0,
      }}
      className={`group relative overflow-hidden rounded-2xl border border-purple-200/70 dark:border-white/10 bg-white/90 dark:bg-zinc-900/75 shadow-[0_8px_28px_rgba(124,58,237,0.05)] dark:shadow-none transition-colors duration-300 hover:border-purple-400/60 dark:hover:border-white/20 hover:bg-white dark:hover:bg-zinc-900/90 will-change-transform ${className}`}
      {...motionProps}
    >
      {/* Subtle border highlight following cursor */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: borderGlow }}
      />

      {/* Ambient radial spotlight */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlightBg }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
