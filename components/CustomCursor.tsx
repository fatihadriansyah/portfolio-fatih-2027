'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import type { PortfolioTheme } from '@/lib/usePortfolioTheme';

const subscribeFinePointer = (callback: () => void) => {
  const mq = window.matchMedia('(pointer: fine)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
};

const getFinePointerSnapshot = () =>
  window.matchMedia('(pointer: fine)').matches;

const getServerSnapshot = () => false;

/**
 * GPU-driven custom cursor that avoids React re-renders on pointer move.
 * Adapts smoothly to Light and Dark modes without garish blend artifacts.
 */
export default function CustomCursor({
  theme = 'dark',
}: {
  theme?: PortfolioTheme;
}) {
  const enabled = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getServerSnapshot
  );
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isTextInput, setIsTextInput] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { stiffness: 500, damping: 36, mass: 0.25 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX - 8);
      cursorY.set(e.clientY - 8);
      setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const overInput = Boolean(
        target.closest('input, textarea, select, [contenteditable="true"]')
      );
      setIsTextInput(overInput);

      if (overInput) {
        setIsHovering(false);
        return;
      }

      const clickable = Boolean(
        target.closest('a, button, [role="button"], [data-cursor="pointer"]') ||
          window.getComputedStyle(target).cursor === 'pointer'
      );
      setIsHovering(clickable);
    };

    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled) return null;

  const isLight = theme === 'light';

  return (
    <motion.div
      aria-hidden="true"
      className={`hidden md:block fixed top-0 left-0 w-4 h-4 rounded-full pointer-events-none z-[9999] will-change-transform ${
        isLight
          ? 'bg-purple-600/80 ring-2 ring-purple-300/60 shadow-[0_0_16px_rgba(147,51,234,0.35)]'
          : 'bg-white mix-blend-difference'
      }`}
      style={{
        x: smoothX,
        y: smoothY,
      }}
      animate={{
        scale: isHovering ? 2.2 : 1,
        opacity: isVisible && !isTextInput ? 1 : 0,
      }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
    />
  );
}
