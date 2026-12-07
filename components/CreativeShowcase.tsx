'use client';

import { useRef, useState, useEffect, useCallback, ReactNode } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowLeft,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Layers,
  Smartphone,
} from 'lucide-react';
import PhotographyArchive from '@/components/PhotographyArchive';
import EdgeGlassBlur from '@/components/EdgeGlassBlur';

// === LIST VIDEO (11 ITEM) ===
const videos = [
  '/vid/HR - Mas Iqbal Rev 1_converted.mp4',
  '/vid/DAXTRO Recruitmen 2_converted.mp4',
  '/vid/1031_1_converted.mp4',
  '/vid/1031_converted.mp4',
  '/vid/1105_1_converted.mp4',
  '/vid/Bag Spa_converted.mp4',
  '/vid/Collab Padepopan_converted.mp4',
  '/vid/Daxtro - Slurry 3 Ton_converted.mp4',
  '/vid/Nyobain Grading_converted.mp4',
  '/vid/Pathlab X Daxtro Rev _converted.mp4',
  '/vid/Pondok Gigi X Daxtro_converted.mp4',
  '/vid/Repair Vetter_converted.mp4',
  '/vid/Retouch_converted.mp4',
  '/vid/Tutorial YelYel_converted.mp4',
];

// === LIST DESIGN (9 ITEM) ===
const designs = [
  '/des/Cover Pengumuman.webp',
  '/des/Cover Revisi.webp',
  '/des/Cover.webp',
  '/des/FEED - H2 Penutupan 1.1.webp',
  '/des/FEED - H3 Penutupan Rev 1.webp',
  '/des/FEED - Hari Sumpah Pemuda Post.webp',
  '/des/FEED - Kalian Tanya, Kami Jawab Rev 1.webp',
  '/des/gyj-birthday.webp',
  '/des/idul fitri.webp',
  '/des/isa-almasih.webp',
  '/des/kaderisasi.webp',
  '/des/lebaran-2025.webp',
  '/des/natal.webp',
  '/des/nyepi.webp',
  '/des/nyepibaru.webp',
  '/des/paskah.webp',
  '/des/ramadhan.webp',
  '/des/Ultah Pak Bobby.webp',
];

export default function CreativeShowcase() {
  const [unmutedVideoIdx, setUnmutedVideoIdx] = useState<number | null>(null);

  return (
    <section className="w-full bg-white dark:bg-black text-zinc-900 dark:text-white relative z-10 transition-colors duration-500">
      {/* 1. PHOTOGRAPHY ARCHIVE (FEATURED STAGE + INTERACTIVE FILMSTRIP + LIGHTBOX) */}
      <PhotographyArchive />

      {/* 2. VIDEO EDITING SHOWCASE */}
      <InteractiveShowcaseRail
        eyebrow="01 // Motion & Reels"
        title="Video Editing"
        subtitle="Vertical Short-Form Content"
        icon={<Smartphone size={22} className="text-purple-600 dark:text-purple-400" />}
        accent="purple"
        itemCount={videos.length}
        hint="Drag, scroll, or click any reel to play/pause & toggle audio"
      >
        {videos.map((src, index) => (
          <VideoCard
            key={`video-${index}`}
            src={src}
            index={index}
            isMuted={unmutedVideoIdx !== index}
            onToggleMute={() =>
              setUnmutedVideoIdx((prev) => (prev === index ? null : index))
            }
          />
        ))}
      </InteractiveShowcaseRail>

      {/* 3. GRAPHIC DESIGNS SHOWCASE */}
      <InteractiveShowcaseRail
        eyebrow="02 // Visual & Editorial"
        title="Graphic Designs"
        subtitle="Flyers, Posters & Social Media"
        icon={<Layers size={22} className="text-blue-600 dark:text-blue-400" />}
        accent="blue"
        itemCount={designs.length}
        hint="Drag or scroll horizontally to explore design works"
      >
        {designs.map((src, index) => (
          <DesignCard key={`design-${index}`} src={src} index={index} />
        ))}
      </InteractiveShowcaseRail>
    </section>
  );
}

// === INTERACTIVE MOMENTUM CAROUSEL RAIL ===
interface InteractiveShowcaseRailProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  icon: ReactNode;
  accent: 'purple' | 'blue';
  itemCount: number;
  hint: string;
  children: ReactNode;
}

function InteractiveShowcaseRail({
  eyebrow,
  title,
  subtitle,
  icon,
  accent,
  itemCount,
  hint,
  children,
}: InteractiveShowcaseRailProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const dragState = useRef({
    active: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });

  const updateScrollState = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 2) {
      setScrollProgress(1);
      setCanScrollLeft(false);
      setCanScrollRight(false);
      return;
    }
    const ratio = Math.min(Math.max(el.scrollLeft / maxScroll, 0), 1);
    setScrollProgress(ratio);
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < maxScroll - 8);
  }, []);

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;

    const observer = new ResizeObserver(updateScrollState);
    observer.observe(el);
    return () => observer.disconnect();
  }, [updateScrollState]);

  const scrollByStep = (direction: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.65, 280);
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    const el = railRef.current;
    if (!el) return;

    dragState.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragState.current;
    const el = railRef.current;
    if (!state.active || !el) return;

    const deltaX = e.clientX - state.startX;
    if (Math.abs(deltaX) > 6) {
      state.moved = true;
      if (!isDragging) setIsDragging(true);
      el.scrollLeft = state.scrollLeft - deltaX * 1.15;
    }
  };

  const endDrag = () => {
    dragState.current.active = false;
    if (isDragging) {
      setTimeout(() => {
        dragState.current.moved = false;
        setIsDragging(false);
      }, 40);
    } else {
      dragState.current.moved = false;
    }
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragState.current.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const accentBorder =
    accent === 'purple'
      ? 'border-purple-600 dark:border-purple-500'
      : 'border-blue-600 dark:border-blue-500';
  const accentBar =
    accent === 'purple'
      ? 'from-purple-600 to-fuchsia-500 dark:from-purple-500 dark:to-fuchsia-400'
      : 'from-blue-600 to-cyan-500 dark:from-blue-500 dark:to-cyan-400';

  return (
    <div className="py-24 md:py-32 border-b border-purple-200/60 dark:border-white/10 overflow-hidden transition-colors duration-500">
      {/* SECTION HEADER & CONTROLS */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-6xl mx-auto px-6 md:pl-10 md:pr-20 lg:pr-24 2xl:px-10 mb-10 md:mb-12"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-zinc-500 uppercase block mb-4">
              {eyebrow}
            </span>
            <div className={`flex items-center gap-4 border-l-4 pl-5 py-1 ${accentBorder}`}>
              <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-zinc-900 border border-purple-200/70 dark:border-white/10">
                {icon}
              </div>
              <div>
                <h3 className="text-3xl md:text-5xl font-bold tracking-tighter uppercase leading-none text-zinc-900 dark:text-white">
                  {title}
                </h3>
                <p className="text-xs md:text-sm text-zinc-600 dark:text-zinc-400 tracking-wider mt-2 font-light">
                  {subtitle}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="text-xs font-mono text-zinc-500 mr-2">
              {String(itemCount).padStart(2, '0')} ITEMS
            </span>
            <button
              type="button"
              onClick={() => scrollByStep(-1)}
              disabled={!canScrollLeft}
              aria-label={`Scroll ${title} left`}
              className="w-11 h-11 rounded-full border border-purple-200/80 dark:border-white/15 bg-white dark:bg-zinc-900/70 flex items-center justify-center text-zinc-800 dark:text-white hover:bg-purple-600 hover:border-purple-600 hover:text-white dark:hover:bg-white dark:hover:text-black disabled:opacity-30 disabled:hover:bg-white dark:disabled:hover:bg-zinc-900/70 disabled:hover:text-zinc-800 dark:disabled:hover:text-white transition-all duration-300 cursor-pointer disabled:cursor-not-allowed shadow-sm"
            >
              <ArrowLeft size={17} />
            </button>
            <button
              type="button"
              onClick={() => scrollByStep(1)}
              disabled={!canScrollRight}
              aria-label={`Scroll ${title} right`}
              className="w-11 h-11 rounded-full border border-purple-200/80 dark:border-white/15 bg-white dark:bg-zinc-900/70 flex items-center justify-center text-zinc-800 dark:text-white hover:bg-purple-600 hover:border-purple-600 hover:text-white dark:hover:bg-white dark:hover:text-black disabled:opacity-30 disabled:hover:bg-white dark:disabled:hover:bg-zinc-900/70 disabled:hover:text-zinc-800 dark:disabled:hover:text-white transition-all duration-300 cursor-pointer disabled:cursor-not-allowed shadow-sm"
            >
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </motion.div>

      {/* HORIZONTAL INTERACTIVE TRACK */}
      <div className="relative">
        <EdgeGlassBlur zIndex="z-20" />

        <div
          ref={railRef}
          onScroll={updateScrollState}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
          onClickCapture={handleClickCapture}
          className={`flex gap-5 md:gap-7 overflow-x-auto hide-scrollbar pl-6 scroll-pl-6 md:pl-[max(2.5rem,calc((100vw_-_72rem)_/_2_+_2.5rem))] md:scroll-pl-[max(2.5rem,calc((100vw_-_72rem)_/_2_+_2.5rem))] pr-6 md:pr-0 pt-3 pb-4 select-none ${
            isDragging
              ? 'cursor-grabbing'
              : 'cursor-grab snap-x snap-mandatory scroll-smooth'
          }`}
        >
          {children}
          <div
            aria-hidden="true"
            className="shrink-0 w-1 md:w-[max(3.25rem,calc((100vw_-_72rem)_/_2_+_3.25rem))] lg:w-[max(4.25rem,calc((100vw_-_72rem)_/_2_+_4.25rem))] 2xl:w-[max(1rem,calc((100vw_-_72rem)_/_2_+_0.75rem))]"
          />
        </div>
      </div>

      {/* PROGRESS BAR & INTERACTION HINT */}
      <div className="max-w-6xl mx-auto px-6 md:pl-10 md:pr-20 lg:pr-24 2xl:px-10 mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="h-1 w-full sm:max-w-xs bg-purple-100 dark:bg-zinc-800 rounded-full overflow-hidden">
          <motion.div
            className={`h-full w-full origin-left rounded-full bg-gradient-to-r ${accentBar}`}
            animate={{ scaleX: Math.max(scrollProgress, 0.08) }}
            transition={{ type: 'spring', stiffness: 220, damping: 30 }}
          />
        </div>
        <span className="text-[11px] font-mono tracking-wider text-zinc-500 uppercase">
          {hint}
        </span>
      </div>
    </div>
  );
}

// === VIDEO CARD (AUTO-PLAY MUTED + INLINE PLAY/PAUSE + MUTE/UNMUTE) ===
function VideoCard({
  src,
  index,
  isMuted,
  onToggleMute,
}: {
  src: string;
  index: number;
  isMuted: boolean;
  onToggleMute: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPausedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  useEffect(() => {
    const cardEl = cardRef.current;
    const videoEl = videoRef.current;
    if (!cardEl || !videoEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          if (!userPausedRef.current) {
            videoEl
              .play()
              .then(() => setIsPlaying(true))
              .catch(() => {
                setIsPlaying(!videoEl.paused);
              });
          }
        } else if (!videoEl.paused) {
          videoEl.pause();
        }
      },
      { rootMargin: '60px', threshold: 0.1 }
    );

    observer.observe(cardEl);
    return () => observer.disconnect();
  }, []);

  const handleTogglePlay = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (videoEl.paused) {
      userPausedRef.current = false;
      videoEl
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      userPausedRef.current = true;
      videoEl.pause();
      setIsPlaying(false);
    }
  };

  return (
    <motion.div
      ref={cardRef}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      onClick={handleTogglePlay}
      data-cursor="pointer"
      className="snap-start relative h-[46vh] md:h-[58vh] aspect-[9/16] shrink-0 rounded-2xl overflow-hidden bg-zinc-900 border border-purple-200/60 dark:border-white/10 hover:border-purple-500/60 group shadow-[0_14px_35px_rgba(88,28,135,0.12)] dark:shadow-2xl cursor-pointer transition-colors duration-300"
    >
      <video
        ref={videoRef}
        src={src}
        loop
        muted={isMuted}
        playsInline
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        className={`w-full h-full object-cover transition-all duration-700 ${
          isPlaying
            ? 'opacity-80 group-hover:opacity-100 grayscale-[25%] group-hover:grayscale-0 group-hover:scale-[1.02]'
            : 'opacity-45 grayscale scale-100'
        }`}
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30" />

      {/* Top Bar: Reel Badge & Mute/Unmute Toggle */}
      <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between z-20">
        <span className="bg-black/70 px-3 py-1 rounded-full text-[10px] font-mono tracking-widest uppercase border border-white/15 text-zinc-100">
          Reel {String(index + 1).padStart(2, '0')}
        </span>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleMute();
          }}
          aria-label={isMuted ? 'Unmute video' : 'Mute video'}
          className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-200 cursor-pointer ${
            isMuted
              ? 'bg-black/70 border-white/15 text-zinc-200 hover:bg-white hover:text-black'
              : 'bg-purple-600 border-purple-400 text-white shadow-[0_0_16px_rgba(168,85,247,0.6)]'
          }`}
        >
          {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
        </button>
      </div>

      {/* Center Play / Pause Indicator */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-10">
        <div
          className={`w-14 h-14 bg-black/65 rounded-full flex items-center justify-center border border-white/25 shadow-xl transition-all duration-300 ${
            isPlaying
              ? 'opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100'
              : 'opacity-100 scale-100 bg-purple-600/90 border-purple-400/60'
          }`}
        >
          {isPlaying ? (
            <Pause size={20} className="text-white" />
          ) : (
            <Play size={20} fill="white" className="text-white ml-0.5" />
          )}
        </div>
      </div>

      {/* Bottom Status Bar */}
      <div className="absolute bottom-3.5 inset-x-3.5 flex items-center justify-between z-20">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleTogglePlay();
          }}
          aria-label={isPlaying ? 'Pause video' : 'Play video'}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 border border-white/15 text-[11px] font-mono uppercase tracking-wider text-zinc-100 hover:bg-white hover:text-black transition-colors cursor-pointer"
        >
          {isPlaying ? (
            <>
              <Pause size={12} /> Pause
            </>
          ) : (
            <>
              <Play size={12} fill="currentColor" /> Play
            </>
          )}
        </button>

        <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-300">
          {isMuted ? 'Muted' : 'Audio On'}
        </span>
      </div>
    </motion.div>
  );
}

// === DESIGN CARD (NO POPUP PREVIEW, SMOOTH HOVER REVEAL) ===
function DesignCard({ src, index }: { src: string; index: number }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="snap-start relative h-[42vh] md:h-[54vh] aspect-[4/5] shrink-0 rounded-2xl overflow-hidden bg-zinc-900 border border-purple-200/60 dark:border-white/10 hover:border-blue-500/60 group shadow-[0_14px_35px_rgba(88,28,135,0.12)] dark:shadow-2xl transition-colors duration-300"
    >
      <Image
        src={src}
        alt={`Graphic Design ${index + 1}`}
        fill
        sizes="(max-width: 768px) 65vw, 420px"
        draggable={false}
        className="object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 grayscale-[25%] group-hover:grayscale-0 group-hover:scale-[1.04]"
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="pointer-events-none absolute bottom-4 inset-x-4 flex items-end justify-between">
        <span className="px-3 py-1 rounded-full bg-black/70 border border-white/15 text-[10px] font-mono tracking-widest uppercase text-zinc-200">
          Design {String(index + 1).padStart(2, '0')}
        </span>
        <span className="text-5xl font-bold font-mono text-white/15 group-hover:text-white/30 transition-colors leading-none select-none">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
    </motion.div>
  );
}
