'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { RotateCw, GripHorizontal } from 'lucide-react';

// Opsional: isi dengan path foto di folder public/ (contoh: "/portrait.png")
const LANYARD_AVATAR_SRC = '/lanyard-avatar.jpg';

interface NodePoint {
  x: number;
  y: number;
  oldX: number;
  oldY: number;
}

const STAGE_WIDTH = 340;
const STAGE_HEIGHT = 468;
const ANCHOR_X = STAGE_WIDTH / 2;
const ANCHOR_Y = 0;
const NODE_COUNT = 6;
const SEGMENT_LENGTH = 26;

function createInitialNodes(): NodePoint[] {
  return Array.from({ length: NODE_COUNT }, (_, i) => ({
    x: ANCHOR_X,
    y: ANCHOR_Y + i * SEGMENT_LENGTH,
    oldX: ANCHOR_X,
    oldY: ANCHOR_Y + i * SEGMENT_LENGTH,
  }));
}

/**
 * Interactive 2.5D physics-driven lanyard ID badge using Verlet rope simulation.
 * Automatically pauses RAF simulation when scrolled off-screen to preserve scroll FPS.
 */
export default function InteractiveLanyard() {
  const stageRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const innerPathRef = useRef<SVGPathElement>(null);
  const cardWrapperRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  const nodesRef = useRef<NodePoint[]>(createInitialNodes());
  const draggingRef = useRef(false);
  const isInViewRef = useRef(true);
  const dragTargetRef = useRef({ x: ANCHOR_X, y: (NODE_COUNT - 1) * SEGMENT_LENGTH });
  const pointerOffsetRef = useRef({ x: 0, y: 0 });

  const [isDragging, setIsDragging] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    let rafId = 0;
    let time = 0;
    let smoothTiltX = 0;
    let smoothTiltY = 0;
    let smoothTiltZ = 0;

    const renderFrame = () => {
      rafId = 0;
      if (!isInViewRef.current && !draggingRef.current) return;

      time += 0.025;
      const nodes = nodesRef.current;

      // 1. Verlet integration
      for (let i = 1; i < nodes.length; i++) {
        const n = nodes[i];
        if (i === nodes.length - 1 && draggingRef.current) {
          n.oldX = n.x;
          n.oldY = n.y;
          n.x = dragTargetRef.current.x;
          n.y = dragTargetRef.current.y;
          continue;
        }

        const vx = (n.x - n.oldX) * 0.965;
        const vy = (n.y - n.oldY) * 0.965;
        n.oldX = n.x;
        n.oldY = n.y;

        const breeze = Math.sin(time + i * 0.4) * 0.03;
        n.x += vx + breeze;
        n.y += vy + 0.45;
      }

      // 2. Distance constraints
      for (let iter = 0; iter < 5; iter++) {
        nodes[0].x = ANCHOR_X;
        nodes[0].y = ANCHOR_Y;

        for (let i = 0; i < nodes.length - 1; i++) {
          const a = nodes[i];
          const b = nodes[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.0001;
          const diff = (dist - SEGMENT_LENGTH) / dist;

          if (i === 0) {
            b.x -= dx * diff;
            b.y -= dy * diff;
          } else if (i + 1 === nodes.length - 1 && draggingRef.current) {
            a.x += dx * diff;
            a.y += dy * diff;
          } else {
            a.x += dx * diff * 0.5;
            a.y += dy * diff * 0.5;
            b.x -= dx * diff * 0.5;
            b.y -= dy * diff * 0.5;
          }
        }
      }

      // 3. Smooth quadratic SVG strap curve
      let d = `M ${nodes[0].x.toFixed(1)} ${nodes[0].y.toFixed(1)}`;
      for (let i = 1; i < nodes.length - 1; i++) {
        const xc = (nodes[i].x + nodes[i + 1].x) * 0.5;
        const yc = (nodes[i].y + nodes[i + 1].y) * 0.5;
        d += ` Q ${nodes[i].x.toFixed(1)} ${nodes[i].y.toFixed(1)}, ${xc.toFixed(1)} ${yc.toFixed(1)}`;
      }
      const last = nodes[nodes.length - 1];
      const prev = nodes[nodes.length - 2];
      d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;

      if (pathRef.current) pathRef.current.setAttribute('d', d);
      if (innerPathRef.current) innerPathRef.current.setAttribute('d', d);

      // 4. Update card position & 3D tilt
      const vxLast = last.x - last.oldX;
      const vyLast = last.y - last.oldY;
      const strapAngle =
        Math.atan2(last.x - prev.x, last.y - prev.y) * (180 / Math.PI);

      const targetTiltZ = Math.max(
        -28,
        Math.min(28, -strapAngle * 0.85 + vxLast * 0.65)
      );
      const targetTiltY = Math.max(
        -22,
        Math.min(22, (last.x - ANCHOR_X) * 0.14 + vxLast * 0.9)
      );
      const targetTiltX = Math.max(
        -18,
        Math.min(
          18,
          -vyLast * 0.8 - (last.y - (NODE_COUNT - 1) * SEGMENT_LENGTH) * 0.06
        )
      );

      smoothTiltX += (targetTiltX - smoothTiltX) * 0.18;
      smoothTiltY += (targetTiltY - smoothTiltY) * 0.18;
      smoothTiltZ += (targetTiltZ - smoothTiltZ) * 0.22;

      if (cardWrapperRef.current) {
        cardWrapperRef.current.style.transform = `translate3d(${(last.x - ANCHOR_X).toFixed(2)}px, ${last.y.toFixed(2)}px, 0) rotateZ(${smoothTiltZ.toFixed(2)}deg) rotateX(${smoothTiltX.toFixed(2)}deg) rotateY(${smoothTiltY.toFixed(2)}deg)`;
      }

      if (glareRef.current) {
        const glareX = 50 + smoothTiltY * 2.2;
        const glareY = 30 - smoothTiltX * 2.2;
        glareRef.current.style.background = `radial-gradient(circle at ${glareX.toFixed(1)}% ${glareY.toFixed(1)}%, rgba(255,255,255,0.42), rgba(168,85,247,0.14) 38%, transparent 70%)`;
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (!rafId) rafId = requestAnimationFrame(renderFrame);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        isInViewRef.current = visible;
        if (visible) {
          startLoop();
        } else if (rafId && !draggingRef.current) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: '80px' }
    );

    observer.observe(stageEl);
    startLoop();

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const toStageCoords = (clientX: number, clientY: number) => {
    const stage = stageRef.current;
    if (!stage) return { x: ANCHOR_X, y: (NODE_COUNT - 1) * SEGMENT_LENGTH };
    const rect = stage.getBoundingClientRect();
    const scaleX = STAGE_WIDTH / rect.width;
    const scaleY = STAGE_HEIGHT / rect.height;
    return {
      x: Math.max(36, Math.min(STAGE_WIDTH - 36, (clientX - rect.left) * scaleX)),
      y: Math.max(55, Math.min(STAGE_HEIGHT - 195, (clientY - rect.top) * scaleY)),
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);

    const pointer = toStageCoords(e.clientX, e.clientY);
    const tip = nodesRef.current[nodesRef.current.length - 1];

    pointerOffsetRef.current = {
      x: tip.x - pointer.x,
      y: tip.y - pointer.y,
    };
    dragTargetRef.current = {
      x: Math.max(36, Math.min(STAGE_WIDTH - 36, pointer.x + pointerOffsetRef.current.x)),
      y: Math.max(55, Math.min(STAGE_HEIGHT - 195, pointer.y + pointerOffsetRef.current.y)),
    };
    draggingRef.current = true;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const pointer = toStageCoords(e.clientX, e.clientY);
    dragTargetRef.current = {
      x: Math.max(36, Math.min(STAGE_WIDTH - 36, pointer.x + pointerOffsetRef.current.x)),
      y: Math.max(55, Math.min(STAGE_HEIGHT - 195, pointer.y + pointerOffsetRef.current.y)),
    };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    draggingRef.current = false;
    setIsDragging(false);
  };

  return (
    <div className="relative w-full flex flex-col items-center select-none">
      <div
        ref={stageRef}
        className="relative w-[340px] max-w-full h-[468px] overflow-visible touch-none"
        style={{ perspective: '950px' }}
      >
        {/* TOP ANCHOR HARDWARE */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 -translate-x-1/2 top-0 z-20 flex flex-col items-center"
        >
          <div className="w-10 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700 border border-zinc-400/50 dark:border-white/20 shadow-sm" />
        </div>

        {/* SVG WOVEN LANYARD STRAP (NO EXPENSIVE LIVE SVG FILTER) */}
        <svg
          viewBox={`0 0 ${STAGE_WIDTH} ${STAGE_HEIGHT}`}
          preserveAspectRatio="xMidYMin meet"
          className="pointer-events-none absolute inset-0 w-full h-full overflow-visible z-10"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="lanyardStrapGrad"
              gradientUnits="userSpaceOnUse"
              x1="170"
              y1="0"
              x2="170"
              y2="160"
            >
              <stop offset="0%" stopColor="#6D28D9" />
              <stop offset="55%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#4C1D95" />
            </linearGradient>
          </defs>
          <path
            ref={pathRef}
            fill="none"
            stroke="url(#lanyardStrapGrad)"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <path
            ref={innerPathRef}
            fill="none"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="2"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />
        </svg>

        {/* PHYSICS-DRIVEN HANGING ID CARD */}
        <div
          ref={cardWrapperRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          data-cursor="pointer"
          className={`absolute left-1/2 top-0 -ml-[114px] w-[228px] origin-top z-20 will-change-transform ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* METAL SWIVEL CLASP */}
          <div className="mx-auto -mt-2 w-7 h-7 flex flex-col items-center justify-end pointer-events-none">
            <div className="w-4 h-4 rounded-full border-[3px] border-zinc-400 dark:border-zinc-500 bg-zinc-200 dark:bg-zinc-800 shadow-sm" />
            <div className="w-2.5 h-3.5 -mt-1 rounded-sm bg-gradient-to-b from-zinc-300 to-zinc-500 dark:from-zinc-500 dark:to-zinc-700 border border-white/40 dark:border-white/20 shadow" />
          </div>

          {/* FLIPPABLE 3D ID BADGE */}
          <motion.div
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 22 }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative w-full h-[296px]"
          >
            {/* === FRONT FACE === */}
            <div
              style={{ backfaceVisibility: 'hidden' }}
              className="absolute inset-0 rounded-[1.6rem] p-5 flex flex-col justify-between overflow-hidden bg-white/95 dark:bg-zinc-900/95 border border-purple-200/90 dark:border-white/15 shadow-[0_20px_45px_rgba(88,28,135,0.16)] dark:shadow-[0_20px_45px_rgba(0,0,0,0.65)]"
            >
              <div
                ref={glareRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 mix-blend-overlay opacity-75"
              />

              <div className="flex flex-col items-center">
                <div className="w-12 h-2 rounded-full bg-zinc-200 dark:bg-black/70 border border-zinc-300/80 dark:border-white/15 mb-3" />
                <div className="w-full flex items-center justify-between text-[10px] font-mono tracking-widest uppercase text-zinc-500 dark:text-zinc-400">
                  <span className="font-bold text-purple-600 dark:text-purple-400">
                    Lanyard ID
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    2026
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-center text-center my-auto pt-2">
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-gradient-to-br from-purple-500 via-violet-500 to-fuchsia-500 p-[2px] shadow-md mb-3.5">
                  <div className="relative w-full h-full rounded-[14px] overflow-hidden bg-purple-50 dark:bg-zinc-950 flex items-center justify-center">
                    {LANYARD_AVATAR_SRC ? (
                      <Image
                        src={LANYARD_AVATAR_SRC}
                        alt="Fatih ID"
                        fill
                        draggable={false}
                        sizes="80px"
                        className="object-cover object-top select-none"
                      />
                    ) : (
                      <span className="text-2xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-purple-600 to-fuchsia-500 dark:from-purple-300 dark:to-white">
                        FA
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="text-base font-bold tracking-tight text-zinc-900 dark:text-white leading-tight">
                  Fatih Adriansyah
                </h3>
                <p className="text-[11px] font-medium text-purple-600 dark:text-purple-400 mt-1">
                  Junior Creative Worker
                </p>
                <p className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400 mt-1">
                  Jakarta Global University
                </p>
              </div>

              <div className="relative z-30 pt-3 border-t border-zinc-200/80 dark:border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-[2px] h-4 opacity-55">
                  {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2].map((w, idx) => (
                    <span
                      key={idx}
                      style={{ width: `${w * 2}px` }}
                      className="h-full bg-zinc-800 dark:bg-zinc-200 rounded-[1px]"
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsFlipped((prev) => !prev);
                  }}
                  aria-label="Flip ID card"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-purple-50 dark:bg-white/10 border border-purple-200/80 dark:border-white/15 text-[10px] font-mono uppercase tracking-wider text-purple-700 dark:text-purple-300 hover:bg-purple-600 hover:text-white dark:hover:bg-purple-500 transition-colors cursor-pointer"
                >
                  <RotateCw size={10} /> Flip
                </button>
              </div>
            </div>

            {/* === BACK FACE === */}
            <div
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
              className="absolute inset-0 rounded-[1.6rem] p-5 flex flex-col justify-between overflow-hidden bg-gradient-to-br from-purple-700 via-violet-800 to-zinc-900 text-white border border-purple-400/30 shadow-[0_20px_45px_rgba(88,28,135,0.25)]"
            >
              <div>
                <div className="w-12 h-2 rounded-full bg-black/40 border border-white/15 mx-auto mb-4" />
                <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-purple-200/80 mb-1">
                  Creator Credentials
                </p>
                <h4 className="text-lg font-bold tracking-tight">
                  Informatics Eng.
                </h4>
              </div>

              <div className="space-y-2.5 text-xs font-mono text-purple-100/90 border-y border-white/15 py-4">
                <div className="flex justify-between">
                  <span className="text-purple-300/80">Focus</span>
                  <span>Visual Media</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-purple-300/80">Gear</span>
                  <span>Sony A6400</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-purple-300/80">Base</span>
                  <span>Depok, IDN</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-widest text-purple-200/70">
                  ID // FTH-2027
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsFlipped((prev) => !prev);
                  }}
                  aria-label="Flip ID card back"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 border border-white/25 text-[10px] font-mono uppercase tracking-wider text-white hover:bg-white hover:text-purple-900 transition-colors cursor-pointer"
                >
                  <RotateCw size={10} /> Front
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500 mt-3">
        <GripHorizontal size={13} className="text-purple-500" />
        Drag &amp; swing card
      </span>
    </div>
  );
}
