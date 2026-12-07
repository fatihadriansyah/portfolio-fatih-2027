'use client';

import {
  useState,
  useRef,
  useEffect,
  useCallback,
  useSyncExternalStore,
} from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  MoveHorizontal,
} from 'lucide-react';
import EdgeGlassBlur from '@/components/EdgeGlassBlur';

interface GalleryPhoto {
  src: string;
  label: string;
  orientation: 'portrait' | 'landscape';
}

// === 18 FOTO DENGAN ORIENTASI ASLI (BEBAS BLACK BAR, TANPA CROP PAKSA) ===

const photos: GalleryPhoto[] = [
  { src: '/gallery/_ARD0450.webp', label: 'Senyum Hangat', orientation: 'portrait' },
  { src: '/gallery/_ARD0652.webp', label: 'Ruang Diskusi', orientation: 'landscape' },
  { src: '/gallery/_ARD0649.webp', label: 'Dalam Perhatian', orientation: 'portrait' },
  { src: '/gallery/_ARD2382.webp', label: 'Energi Muda', orientation: 'landscape' },
  { src: '/gallery/_ARD1018.webp', label: 'Langkah Tegas', orientation: 'portrait' },
  { src: '/gallery/_ARD3171.webp', label: 'Belajar Bersama', orientation: 'landscape' },
  { src: '/gallery/_ARD1062.webp', label: 'Di Atas Mimbar', orientation: 'portrait' },
  { src: '/gallery/_ARD3209.webp', label: 'Berbagi Cerita', orientation: 'landscape' },
  { src: '/gallery/_ARD1310.webp', label: 'Suara Panggung', orientation: 'portrait' },
  { src: '/gallery/_ARD4713.webp', label: 'Malam Kebersamaan', orientation: 'landscape' },
  { src: '/gallery/_ARD5067.webp', label: 'Gaun Biru', orientation: 'portrait' },
  { src: '/gallery/_ARD4932.webp', label: 'Bersama Sahabat', orientation: 'landscape' },
  { src: '/gallery/DSC00543.webp', label: 'Pahlawan Jalanan', orientation: 'portrait' },
  { src: '/gallery/_ARD5072.webp', label: 'Potret Malam', orientation: 'landscape' },
  { src: '/gallery/DSC03001.webp', label: 'Sorotan Media', orientation: 'portrait' },
  { src: '/gallery/_ARD5108.webp', label: 'Momen Bersama', orientation: 'landscape' },
  { src: '/gallery/DSC03020.webp', label: 'Di Balik Keramaian', orientation: 'portrait' },
  { src: '/gallery/_ARD5655.webp', label: 'Pejuang Jalanan', orientation: 'landscape' },
  { src: '/gallery/DSC03289_1.webp', label: 'Gestur Spontan', orientation: 'portrait' },
  { src: '/gallery/DSC00410.webp', label: 'Era Elektrik', orientation: 'landscape' },
  { src: '/gallery/DSC04595_1.webp', label: 'Senyum Candid', orientation: 'portrait' },
  { src: '/gallery/DSC02251.webp', label: 'Jejak Cahaya', orientation: 'landscape' },
  { src: '/gallery/DSC06086.webp', label: 'Distorsi Irama', orientation: 'portrait' },
  { src: '/gallery/DSC03663.webp', label: 'Dalam Gerak', orientation: 'landscape' },
  { src: '/gallery/DSC06204_1.webp', label: 'Wajah Jalanan', orientation: 'portrait' },
  { src: '/gallery/DSC03698.webp', label: 'Irama Panggung', orientation: 'landscape' },
  { src: '/gallery/DSC06237.webp', label: 'Di Tengah Sorotan', orientation: 'portrait' },
  { src: '/gallery/DSC09645.webp', label: 'Sorot Panggung', orientation: 'landscape' },
  { src: '/gallery/DSC06254.webp', label: 'Kelopak Merah', orientation: 'portrait' },
  { src: '/gallery/DSC09979.webp', label: 'Detail Otomotif', orientation: 'landscape' },
  { src: '/gallery/DSC09730.webp', label: 'Semangat Merdeka', orientation: 'portrait' },
  { src: '/gallery/IMG_20250831_231920.webp', label: 'Merah Putih', orientation: 'landscape' },
  { src: '/gallery/IMG_20251126_144725.webp', label: 'Lukisan Cahaya', orientation: 'portrait' },
  { src: '/gallery/IMG_20261107_103952.webp', label: 'Senyum Spontan', orientation: 'portrait' },
  { src: '/gallery/IMG_20261107_155851.webp', label: 'Eksplorasi Aroma', orientation: 'portrait' },
];


// Desktop hover devices: B&W at rest -> Full Color on hover; mobile/touch: Full Color from start
const ADAPTIVE_GRAYSCALE_CLASS =
  'grayscale-0 [@media(hover:hover)_and_(pointer:fine)]:grayscale [@media(hover:hover)_and_(pointer:fine)]:brightness-90 [@media(hover:hover)_and_(pointer:fine)]:contrast-110 [@media(hover:hover)_and_(pointer:fine)]:group-hover:grayscale-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:brightness-100 [@media(hover:hover)_and_(pointer:fine)]:group-hover:contrast-100';

const emptySubscribe = () => () => {};

/**
 * Curved Wide-Lens 3D Photography Gallery:
 * Center frame sits undistorted; side frames curve inward and widen laterally
 * like an ultra-wide optical lens. Supports drag, click-to-focus, and fullscreen Lightbox.
 */
export default function PhotographyArchive() {
  const total = photos.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stageWidthRef = useRef(1200);

  // Physics state kept in refs for 60fps zero-rerender 3D transforms
  const currentPosRef = useRef(0);
  const targetPosRef = useRef(0);
  const activeIndexRef = useRef(0);
  const rafIdRef = useRef(0);

  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startTarget: number;
    lastX: number;
    velocity: number;
    moved: boolean;
    clickedIndex: number | null;
  }>({
    active: false,
    startX: 0,
    startTarget: 0,
    lastX: 0,
    velocity: 0,
    moved: false,
    clickedIndex: null,
  });

  const applyTransforms = useCallback(() => {
    const pos = currentPosRef.current;
    const width = stageWidthRef.current;
    const isMobile = width < 640;
    const baseSpacing = isMobile ? 235 : 325;

    for (let i = 0; i < total; i++) {
      const el = cardRefs.current[i];
      if (!el) continue;

      // Shortest signed circular distance in [-total/2, total/2]
      let d = (((i - pos) % total) + total) % total;
      if (d > total / 2) d -= total;

      const absD = Math.abs(d);
      if (absD > 3.8) {
        el.style.opacity = '0';
        el.style.pointerEvents = 'none';
        el.style.transform = 'translate3d(-9999px, 0, 0)';
        continue;
      }

      // Concave wide-lens cylindrical curve:
      // Center (d=0) -> normal 1:1; outer left/right -> curve forward (+Z) & widen (scaleX)
      const x =
        d * baseSpacing +
        Math.sign(d) * (d * d) * (isMobile ? 16 : 28);
      const z = Math.min(250, d * d * (isMobile ? 22 : 34));
      const rotateY = Math.max(-50, Math.min(50, -d * 16.5));
      const scaleX = 1 + Math.min(0.36, d * d * 0.042);
      const scaleY = 1 + Math.min(0.14, d * d * 0.015);
      const opacity = Math.max(0, Math.min(1, 1 - Math.max(0, absD - 2.3) * 0.68));

      el.style.opacity = opacity.toFixed(3);
      el.style.pointerEvents = opacity > 0.15 ? 'auto' : 'none';
      el.style.zIndex = String(Math.round(50 - absD * 10));
      el.style.transform = `translate3d(${x.toFixed(1)}px, 0px, ${z.toFixed(
        1
      )}px) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scaleX.toFixed(
        3
      )}, ${scaleY.toFixed(3)}, 1)`;
    }
  }, [total]);

  const startAnimation = useCallback(() => {
    if (rafIdRef.current) return;

    const tick = () => {
      const diff = targetPosRef.current - currentPosRef.current;

      if (!dragRef.current.active && Math.abs(diff) < 0.0008) {
        currentPosRef.current = targetPosRef.current;
        applyTransforms();
        rafIdRef.current = 0;
        return;
      }

      const ease = dragRef.current.active ? 0.35 : 0.14;
      currentPosRef.current += diff * ease;
      applyTransforms();

      // Sync React active index badge only when crossing nearest integer
      const nearest =
        ((Math.round(currentPosRef.current) % total) + total) % total;
      if (nearest !== activeIndexRef.current) {
        activeIndexRef.current = nearest;
        setActiveIndex(nearest);
      }

      rafIdRef.current = requestAnimationFrame(tick);
    };

    rafIdRef.current = requestAnimationFrame(tick);
  }, [applyTransforms, total]);

  // Measure stage width & initialize transforms
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const updateWidth = () => {
      stageWidthRef.current = stage.clientWidth || window.innerWidth;
      applyTransforms();
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(stage);

    return () => {
      observer.disconnect();
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
    };
  }, [applyTransforms]);

  const stepBy = useCallback(
    (delta: number) => {
      targetPosRef.current = Math.round(targetPosRef.current) + delta;
      const nextIdx =
        ((Math.round(targetPosRef.current) % total) + total) % total;
      activeIndexRef.current = nextIdx;
      setActiveIndex(nextIdx);
      startAnimation();
    },
    [startAnimation, total]
  );

  const handlePrev = useCallback(() => stepBy(-1), [stepBy]);
  const handleNext = useCallback(() => stepBy(1), [stepBy]);

  const handleCardClick = useCallback(
    (index: number) => {
      // Shortest signed step from active center
      let d =
        (((index - Math.round(targetPosRef.current)) % total) + total) % total;
      if (d > total / 2) d -= total;

      if (d === 0) {
        setIsLightboxOpen(true);
      } else {
        stepBy(d);
      }
    },
    [stepBy, total]
  );

  // Pointer drag with inertia & snap-to-nearest frame (clicks handled cleanly on pointerup)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;

    const cardEl = (e.target as HTMLElement).closest('[data-card-index]');
    const clickedIndex = cardEl
      ? Number(cardEl.getAttribute('data-card-index'))
      : null;

    dragRef.current = {
      active: true,
      startX: e.clientX,
      startTarget: targetPosRef.current,
      lastX: e.clientX,
      velocity: 0,
      moved: false,
      clickedIndex,
    };
    setIsDragging(true);
    startAnimation();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    if (!state.active) return;

    const dxTotal = e.clientX - state.startX;
    if (Math.abs(dxTotal) > 6) {
      state.moved = true;
      if (!e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.setPointerCapture(e.pointerId);
      }
    }

    const sensitivity = stageWidthRef.current < 640 ? 210 : 280;
    state.velocity = e.clientX - state.lastX;
    state.lastX = e.clientX;
    targetPosRef.current = state.startTarget - dxTotal / sensitivity;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    if (!state.active) return;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const wasClick = !state.moved;
    const clickedIndex = state.clickedIndex;
    state.active = false;
    state.moved = false;
    state.clickedIndex = null;
    setIsDragging(false);

    if (wasClick && clickedIndex !== null) {
      handleCardClick(clickedIndex);
      return;
    }

    // Apply light throw inertia and snap cleanly to nearest frame
    const throwOffset = Math.max(-2, Math.min(2, -state.velocity * 0.035));
    targetPosRef.current = Math.round(targetPosRef.current + throwOffset);

    const nextIdx =
      ((Math.round(targetPosRef.current) % total) + total) % total;
    activeIndexRef.current = nextIdx;
    setActiveIndex(nextIdx);
    startAnimation();
  };

  // Keyboard navigation & scroll lock when Lightbox is open
  useEffect(() => {
    if (!isLightboxOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLightboxOpen, handlePrev, handleNext]);

  const activePhoto = photos[activeIndex];

  return (
    <div className="py-24 md:py-32 border-y border-purple-200/60 dark:border-white/10 bg-[#FAF8FF] dark:bg-black overflow-hidden transition-colors duration-300">
      {/* SECTION HEADER */}
      <div className="max-w-6xl mx-auto px-6 md:pl-10 md:pr-20 lg:pr-24 2xl:px-10 mb-10 md:mb-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-purple-600 dark:text-purple-400 uppercase block mb-4">
              00 // Photography Archive
            </span>
            <div className="flex items-center gap-4 border-l-4 border-purple-600 dark:border-purple-500 pl-5 py-1">
              <div className="p-2.5 rounded-xl bg-purple-100/80 dark:bg-zinc-900 border border-purple-200/70 dark:border-white/10">
                <Camera
                  size={22}
                  className="text-purple-600 dark:text-purple-400"
                />
              </div>
              <div>
                <h2 className="text-3xl md:text-5xl font-bold tracking-tighter uppercase leading-none text-zinc-900 dark:text-white">
                  	SELECTED PHOTOGRAPHY.
                </h2>
                <p className="text-xs md:text-sm text-zinc-600 dark:text-zinc-400 tracking-wider mt-2 font-light">
                  A collection of my photography across events, portraits, and everyday moments.
                </p>
              </div>
            </div>
          </div>

          {/* FRAME COUNTER + CONTROLS */}
          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="px-3.5 py-1.5 rounded-full bg-white dark:bg-zinc-900 border border-purple-200/80 dark:border-white/15 text-xs font-mono text-zinc-700 dark:text-zinc-300 shadow-sm">
              FRAME{' '}
              <strong className="text-purple-600 dark:text-purple-400">
                {String(activeIndex + 1).padStart(2, '0')}
              </strong>{' '}
              / {String(total).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous photo"
              className="w-10 h-10 rounded-full border border-purple-200/80 dark:border-white/15 bg-white dark:bg-zinc-900 flex items-center justify-center text-zinc-800 dark:text-white hover:bg-purple-600 hover:border-purple-600 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer shadow-sm"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next photo"
              className="w-10 h-10 rounded-full border border-purple-200/80 dark:border-white/15 bg-white dark:bg-zinc-900 flex items-center justify-center text-zinc-800 dark:text-white hover:bg-purple-600 hover:border-purple-600 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer shadow-sm"
            >
              <ChevronRight size={18} />
            </button>
            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              aria-label="Expand active photo"
              className="w-10 h-10 rounded-full border border-purple-200/80 dark:border-white/15 bg-white dark:bg-zinc-900 flex items-center justify-center text-zinc-800 dark:text-white hover:bg-purple-600 hover:border-purple-600 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer shadow-sm"
            >
              <Maximize2 size={16} />
            </button>
          </div>
        </motion.div>
      </div>

      {/* === CURVED WIDE-LENS 3D GALLERY STAGE === */}
      <div className="relative w-full">
        {/* iOS-Style Progressive Frosted Glass Edge Blurs (Aligned to Purple Bar) */}
        <EdgeGlassBlur zIndex="z-[60]" />

        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className={`relative w-full h-[400px] sm:h-[460px] md:h-[500px] flex items-center justify-center overflow-hidden select-none touch-pan-y ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          style={{
            perspective: '780px',
            perspectiveOrigin: '50% 50%',
          }}
        >
          <div
            className="relative w-full h-full flex items-center justify-center"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {photos.map((photo, idx) => {
              const isPortrait = photo.orientation === 'portrait';
              const isActive = idx === activeIndex;

              return (
                <div
                  key={photo.src}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  data-card-index={idx}
                  data-cursor="pointer"
                  className={`group absolute rounded-2xl overflow-hidden bg-zinc-900 will-change-transform transition-[border-color,box-shadow] duration-300 ${
                    isPortrait
                      ? 'w-[195px] sm:w-[235px] md:w-[250px] aspect-[9/16]'
                      : 'w-[280px] sm:w-[360px] md:w-[400px] aspect-[16/9]'
                  } ${
                    isActive
                      ? 'border-2 border-purple-500/80 dark:border-purple-400/80 shadow-[0_24px_55px_rgba(124,58,237,0.24)] dark:shadow-[0_24px_55px_rgba(0,0,0,0.85)]'
                      : 'border border-purple-200/70 dark:border-white/15 shadow-[0_14px_34px_rgba(88,28,135,0.14)] dark:shadow-[0_14px_34px_rgba(0,0,0,0.7)]'
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt={`Fatih Photography ${photo.label}`}
                    fill
                    sizes={isPortrait ? '280px' : '440px'}
                    draggable={false}
                    className={`object-cover transition-all duration-700 ease-out group-hover:scale-[1.03] ${ADAPTIVE_GRAYSCALE_CLASS}`}
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

                  <div className="pointer-events-none absolute bottom-3 inset-x-3 flex items-center justify-between gap-2">
                    <span className="whitespace-nowrap px-2.5 py-1 rounded-full bg-black/70 border border-white/15 text-[9px] sm:text-[10px] font-mono tracking-widest uppercase text-zinc-100">
                      {photo.label}
                    </span>

                    {isActive && (
                      <span className="whitespace-nowrap px-2.5 py-1 rounded-full bg-purple-600/90 text-[9px] font-mono tracking-widest uppercase text-white">
                        <span className="hidden sm:inline">VIEW </span>Zoom
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* BOTTOM INDICATOR DOTS & INTERACTION HINT */}
      <div className="max-w-6xl mx-auto px-6 md:pl-10 md:pr-20 lg:pr-24 2xl:px-10 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 flex-wrap justify-center">
          {photos.map((photo, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={photo.src}
                type="button"
                onClick={() => handleCardClick(idx)}
                aria-label={`Jump to ${photo.label}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  active
                    ? 'w-7 bg-purple-600 dark:bg-purple-400'
                    : 'w-1.5 bg-purple-200 dark:bg-zinc-700 hover:bg-purple-400'
                }`}
              />
            );
          })}
        </div>

        <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-zinc-500">
          <MoveHorizontal size={13} className="text-purple-500" />
          Drag curve • Click side to center • Click center to expand
        </span>
      </div>

      {/* === FULLSCREEN LIGHTBOX MODAL (PORTAL ABOVE NAVBAR & DOCK) === */}
      {isMounted &&
        createPortal(
          <AnimatePresence>
            {isLightboxOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                onClick={() => setIsLightboxOpen(false)}
                className="fixed inset-0 z-[100] bg-black/95 flex flex-col justify-between p-4 sm:p-6 md:p-8 select-none"
              >
                <div className="flex items-center justify-between text-white z-20">
                  <span className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-mono tracking-widest uppercase">
                    {activePhoto.label} —{' '}
                    {String(activeIndex + 1).padStart(2, '0')} /{' '}
                    {String(total).padStart(2, '0')}
                  </span>

                  <button
                    type="button"
                    onClick={() => setIsLightboxOpen(false)}
                    aria-label="Close lightbox"
                    className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex-1 my-4 w-full max-w-5xl mx-auto"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`lb-${activePhoto.src}`}
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.2 }}
                      className="relative w-full h-full"
                    >
                      <Image
                        src={activePhoto.src}
                        alt={`Fatih Photography ${activePhoto.label}`}
                        fill
                        sizes="95vw"
                        className="object-contain"
                        priority
                      />
                    </motion.div>
                  </AnimatePresence>

                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous photo in lightbox"
                    className="absolute left-1 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/70 border border-white/20 text-white flex items-center justify-center hover:bg-purple-600 hover:border-purple-500 transition-colors cursor-pointer"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next photo in lightbox"
                    className="absolute right-1 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/70 border border-white/20 text-white flex items-center justify-center hover:bg-purple-600 hover:border-purple-500 transition-colors cursor-pointer"
                  >
                    <ChevronRight size={22} />
                  </button>
                </div>

                <div className="text-center text-[11px] font-mono uppercase tracking-widest text-zinc-400">
                  Use ← / → arrows • Press Esc to close
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
