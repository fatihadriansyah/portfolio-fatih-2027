'use client';

/**
 * iOS-style progressive frosted glass blur overlays for left/right showcase edges.
 * Aligned horizontally with the purple section accent bar on md+ screens.
 */
export default function EdgeGlassBlur({ zIndex = 'z-20' }: { zIndex?: string }) {
  return (
    <>
      {/* Left progressive frosted glass (ends right at the purple vertical bar) */}
      <div
        aria-hidden="true"
        className={`hidden md:block pointer-events-none absolute inset-y-0 left-0 ${zIndex} md:w-[max(2.5rem,calc((100vw_-_72rem)_/_2_+_2.5rem))] bg-white/35 dark:bg-black/35 backdrop-blur-lg backdrop-saturate-150`}
        style={{
          maskImage:
            'linear-gradient(to right, black 28%, rgba(0,0,0,0.6) 65%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, black 28%, rgba(0,0,0,0.6) 65%, transparent 100%)',
        }}
      />

      {/* Right progressive frosted glass (mirrors right rail / dock clearance) */}
      <div
        aria-hidden="true"
        className={`hidden md:block pointer-events-none absolute inset-y-0 right-0 ${zIndex} md:w-[max(5rem,calc((100vw_-_72rem)_/_2_+_5rem))] lg:w-[max(6rem,calc((100vw_-_72rem)_/_2_+_6rem))] 2xl:w-[max(2.5rem,calc((100vw_-_72rem)_/_2_+_2.5rem))] bg-white/35 dark:bg-black/35 backdrop-blur-lg backdrop-saturate-150`}
        style={{
          maskImage:
            'linear-gradient(to left, black 28%, rgba(0,0,0,0.6) 65%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to left, black 28%, rgba(0,0,0,0.6) 65%, transparent 100%)',
        }}
      />
    </>
  );
}
