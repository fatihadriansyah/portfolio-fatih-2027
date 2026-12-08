'use client';

import { useState, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
} from 'framer-motion';
import {
  Briefcase,
  Heart,
  ChevronDown,
  ChevronUp,
  MapPin,
} from 'lucide-react';
import TiltSpotlightCard from '@/components/TiltSpotlightCard';

// --- DATA ORGANISASI (Timeline Vertikal) ---
const organizations = [
  {
    role: 'Head of Media & Communication Department',
    org: 'BEM JGU',
    period: 'Nov 2026 - Present',
    desc: 'Leading the media and communication team, overseeing creative content production, visual identity, and organizational publication strategies.',
  },
  {
    role: 'Head of Photography Department',
    org: 'Multimedia JGU',
    period: 'Nov 2025 - Nov 2026',
    desc: 'Leading photography projects, organizing educational workshops, coordinating event documentation, and developing members’ photography skills.',
  },
  {
    role: 'Creative Division Member',
    org: 'Jakarta Book Party',
    period: 'Jan 2026 - Jul 2026',
    desc: 'Creating visual assets for social media, literacy campaigns, and community publications while maintaining a consistent visual identity.',
  },
  {
    role: 'Staff of Media & Communication',
    org: 'HIMATIF JGU',
    period: 'Oct 2024 - Present',
    desc: 'Producing graphic designs, photography, and video content for organizational publications, event documentation, and social media management.',
  },
  {
    role: 'Staff of Photography',
    org: 'Multimedia JGU',
    period: 'Oct 2024 - Nov 2025',
    desc: 'Documenting university events, contributing to photography projects, and developing technical skills through collaborative workshops.',
  },
];

// --- DATA VOLUNTEER (Grid dengan Load More) ---

// --- DATA VOLUNTEER ---
const volunteers = [
  {
    role: 'Documentation Team',
    event: 'Conference on Indonesia Foreign Policy 2026',
    date: '21 Nov 2026',
    desc: 'Documented exclusive moments in the VIP Lounge, capturing interactions between government officials and distinguished guests.',
  },
  {
    role: 'Ticketing Documentation',
    event: 'Comic Frontier 23',
    date: 'Nov 2026',
    desc: 'Documented ticketing queues, visitor activities, cosplayers, and staff operations throughout the event.',
  },
  {
    role: 'Documentation Team',
    event: 'Indonesia Net Zero Summit 2026',
    date: '1 Aug 2026',
    desc: 'Captured keynote speakers, public figures, and main ballroom activities during an international climate conference.',
  },
  {
    role: 'Documentation Team',
    event: 'OtakuWave Vol. 2',
    date: '27 Jul 2026',
    desc: 'Covered stage performances, ticketing areas, food booths, and visitor activities for promotional content and event documentation.',
  },
  {
    role: 'Crowd Control Division',
    event: 'Animeverse Festival 2026',
    date: '6 - 7 Jun 2026',
    desc: 'Managed visitor queues, ticket redemption, admission procedures, and on-site information to ensure smooth event operations.',
  },
  {
    role: 'Documentation Team',
    event: 'Trinkieland Vol. 4',
    date: '23 - 24 May 2026',
    desc: 'Documented live performances, workshops, sponsor products, event staff, and activities across more than 100 tenant booths.',
  },
  {
    role: 'Ticketing Documentation',
    event: 'Comic Frontier 22',
    date: '16 - 17 May 2026',
    desc: 'Captured ticketing operations, visitor queues, cosplayer interactions, and staff activities while supporting visitor flow.',
  },
  {
    role: 'Documentation Team',
    event: 'Greatest Love of All Concert',
    date: '18 Apr 2026',
    desc: 'Covered the entire concert, including backstage activities and VIP areas, delivering approximately 1,200 curated photographs.',
  },
  {
    role: 'Security Division',
    event: 'Symphonime: Shounen+',
    date: '11 Apr 2026',
    desc: 'Conducted visitor bag inspections, managed entrance queues, and maintained safety and order throughout the concert.',
  },
  {
    role: 'Documentation Team',
    event: 'K-Wonderland Vol. 2',
    date: '7 Feb 2026',
    desc: 'Documented main stage activities, 25 sponsor products, tenant booths, and visitor interactions throughout the festival.',
  },
  {
    role: 'Crowd Control Division',
    event: 'Animeverse Festival 2025',
    date: '7 Dec 2025',
    desc: 'Managed ticketing queues, visitor admission, and crowd flow while providing event information to attendees.',
  },
  {
    role: 'Documentation Team',
    event: 'Conference on Indonesia Foreign Policy 2025',
    date: '29 Nov 2025',
    desc: 'Provided exclusive VIP Lounge photography, documenting high-profile government officials and distinguished guests for official publications.',
  },
  {
    role: 'Documentation Team',
    event: 'ADGI Design Week 2025',
    date: '19 & 23 Nov 2025',
    desc: 'Captured opening and closing ceremonies, creative exhibitions, design works, and audience interactions.',
  },
  {
    role: 'Ticketing Documentation',
    event: 'Comic Frontier 21',
    date: '15 - 16 Nov 2025',
    desc: 'Documented visitor queues, cosplayers, and ticketing staff while assisting with ticket redemption and crowd management.',
  },
  {
    role: 'Documentation Team',
    event: 'Connect for Change (C4C) Summit 2025',
    date: '21 Oct 2025',
    desc: 'Covered speaker sessions and audience interactions in the Impact Room, delivering curated photographs for real-time social media publications.',
  },
  {
    role: 'Documentation Team',
    event: 'Temu Pendidik Nusantara XII',
    date: '11 - 12 Oct 2025',
    desc: 'Documented educational sessions, discussions, and volunteer activities at the RSG Stage for event publications and internal archives.',
  },
  {
    role: 'Documentation Team',
    event: 'ASEAN for the Peoples Conference',
    date: '4 - 5 Oct 2025',
    desc: 'Provided photographic coverage of international conference sessions, prominent speakers, and public figures across multiple event areas.',
  },
  {
    role: 'Security Division',
    event: 'Chibicon Jakarta 2025',
    date: '2 - 3 Aug 2025',
    desc: 'Managed entrance security, validated visitor tickets, and coordinated crowd movement to maintain safe and orderly access.',
  },
  {
    role: 'Documentation Team',
    event: 'Indonesia Net Zero Summit 2025',
    date: '26 Jul 2025',
    desc: 'Documented keynote sessions, prominent speakers, and main ballroom activities during an international climate conference.',
  },
  {
    role: 'Ticketing Documentation',
    event: 'Comic Frontier 20',
    date: 'May 2025',
    desc: 'Documented ticketing queues, visitor activities, and event staff while assisting with ticket redemption and admission procedures.',
  },
];

export default function Experience() {
  const [activeTab, setActiveTab] = useState<'org' | 'vol'>('org');
  const [showAllVolunteers, setShowAllVolunteers] = useState(false);

  return (
    <section className="bg-white dark:bg-black text-zinc-900 dark:text-white py-20 md:py-36 relative z-10 overflow-hidden transition-colors duration-500">
      <div className="max-w-6xl mx-auto px-6 md:pl-10 md:pr-20 lg:pr-24 2xl:px-10">
        {/* HEADER & TABS */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-20 gap-6 md:gap-8"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-purple-600 dark:bg-purple-500" />
              <span className="text-purple-600 dark:text-purple-400 font-mono text-xs tracking-[0.25em] uppercase">
                PROFESSIONAL &amp; COMMUNITY
              </span>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[0.95]">
              My <span className="text-zinc-300 dark:text-zinc-600"></span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 via-purple-500 to-zinc-900 dark:from-purple-400 dark:via-fuchsia-200 dark:to-white">
                Experiences
              </span>
            </h2>
          </div>

          {/* INTERACTIVE TAB SWITCHER */}
          <div className="bg-purple-50/95 dark:bg-zinc-900/85 p-1.5 rounded-full border border-purple-200/70 dark:border-white/10 flex items-center gap-1 self-start md:self-auto">
            <TabButton
              active={activeTab === 'org'}
              onClick={() => setActiveTab('org')}
              icon={<Briefcase size={15} />}
              label="Organization"
              count={organizations.length}
            />
            <TabButton
              active={activeTab === 'vol'}
              onClick={() => setActiveTab('vol')}
              icon={<Heart size={15} />}
              label="Volunteer"
              count={volunteers.length}
            />
          </div>
        </motion.div>

        {/* CONTENT AREA */}
        <AnimatePresence mode="wait">
          {activeTab === 'org' ? (
            <OrganizationTimeline key="org" />
          ) : (
            <VolunteerGrid
              key="vol"
              showAll={showAllVolunteers}
              onToggle={() => setShowAllVolunteers((prev) => !prev)}
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function TabButton({
  active,
  onClick,
  icon,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  count: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative px-3.5 sm:px-5 md:px-7 py-2 sm:py-2.5 md:py-3 rounded-full text-xs sm:text-sm font-medium transition-colors duration-300 z-10 cursor-pointer ${
        active
          ? 'text-white dark:text-black'
          : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
      }`}
    >
      {active && (
        <motion.div
          layoutId="experienceActiveTab"
          className="absolute inset-0 bg-purple-600 dark:bg-white rounded-full -z-10 shadow-[0_4px_20px_rgba(147,51,234,0.3)] dark:shadow-[0_0_24px_rgba(255,255,255,0.2)]"
          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
        />
      )}
      <span className="flex items-center gap-2">
        {icon}
        <span>{label}</span>
        <span
          className={`text-[11px] font-mono px-1.5 py-0.5 rounded-full ${
            active
              ? 'bg-white/20 text-white dark:bg-black/10 dark:text-black/70'
              : 'bg-purple-200/50 text-zinc-600 dark:bg-white/5 dark:text-zinc-500'
          }`}
        >
          {String(count).padStart(2, '0')}
        </span>
      </span>
    </button>
  );
}

function OrganizationTimeline() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <MobileOrganizationTimeline />
      <DesktopOrganizationTimeline />
    </motion.div>
  );
}

function MobileOrganizationTimeline() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const mobileTimelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: mobileTimelineRef,
    offset: ['start 85%', 'end 65%'],
  });
  const lineProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div
      ref={mobileTimelineRef}
      className="md:hidden relative pl-7 space-y-3 py-2"
    >
      {/* Static Background Rail */}
      <div
        aria-hidden="true"
        className="absolute left-2 top-5 bottom-5 w-px bg-purple-200 dark:bg-zinc-800/80"
      />
      {/* Scroll-Driven Glowing Progress Rail */}
      <motion.div
        aria-hidden="true"
        style={{ scaleY: lineProgress }}
        className="absolute left-2 top-5 bottom-5 w-px origin-top bg-gradient-to-b from-purple-600 via-violet-500 to-fuchsia-400 dark:from-purple-500 dark:via-fuchsia-400 dark:to-white shadow-[0_0_12px_rgba(147,51,234,0.5)]"
      />

      {organizations.map((item, index) => {
        const isOpen = expandedIndex === index;
        return (
          <motion.div
            key={`${item.org}-${item.role}`}
            initial={{ opacity: 0, x: -14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.4,
              delay: index * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative"
          >
            {/* Active/Inactive Timeline Node */}
            <div
              className={`absolute -left-[25px] top-5 w-3 h-3 rounded-full border-2 transition-all duration-300 ${
                isOpen
                  ? 'bg-purple-600 border-purple-600 dark:bg-purple-500 dark:border-purple-400 scale-125 shadow-[0_0_12px_rgba(147,51,234,0.55),0_0_0_4px_#ffffff] dark:shadow-[0_0_12px_rgba(168,85,247,0.6),0_0_0_4px_#000000]'
                  : 'bg-white dark:bg-zinc-900 border-purple-300 dark:border-zinc-600 shadow-[0_0_0_4px_#ffffff] dark:shadow-[0_0_0_4px_#000000]'
              }`}
            />

            <div
              className={`relative overflow-hidden rounded-2xl border transition-all duration-300 ${
                isOpen
                  ? 'border-purple-400/75 dark:border-purple-400/45 bg-white dark:bg-zinc-900/95 shadow-[0_12px_30px_rgba(147,51,234,0.12)] dark:shadow-[0_12px_30px_rgba(147,51,234,0.18)]'
                  : 'border-purple-200/70 dark:border-white/10 bg-white/85 dark:bg-zinc-900/65 shadow-[0_4px_16px_rgba(124,58,237,0.04)] dark:shadow-none'
              }`}
            >
              {/* Active Ambient Wash */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                  isOpen ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  background:
                    'radial-gradient(280px circle at 90% 10%, rgba(168, 85, 247, 0.14), transparent 70%)',
                }}
              />

              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setExpandedIndex(isOpen ? null : index)}
                className="relative z-10 w-full text-left p-4 flex items-start justify-between gap-3 cursor-pointer"
              >
                <div className="min-w-0 flex-1">
                  <span className="inline-block font-mono text-[10px] text-purple-700 dark:text-purple-200/85 bg-purple-100/80 dark:bg-purple-500/15 px-2.5 py-0.5 rounded-full border border-purple-200/80 dark:border-purple-500/20 mb-2">
                    {item.period}
                  </span>
                  <h3
                    className={`text-[15px] font-bold leading-snug transition-colors duration-300 ${
                      isOpen
                        ? 'text-purple-700 dark:text-purple-300'
                        : 'text-zinc-900 dark:text-white'
                    }`}
                  >
                    {item.role}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium mt-0.5">
                    {item.org}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className={`mt-1 w-7 h-7 rounded-full shrink-0 flex items-center justify-center border transition-all duration-300 ${
                    isOpen
                      ? 'bg-purple-600 border-purple-600 text-white rotate-180 dark:bg-purple-500 dark:border-purple-400'
                      : 'bg-purple-50/80 dark:bg-white/5 border-purple-200/70 dark:border-white/10 text-zinc-500 dark:text-zinc-400'
                  }`}
                >
                  <ChevronDown size={14} />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden relative z-10"
                  >
                    <div className="px-4 pb-4">
                      <div className="h-px w-full bg-purple-100 dark:bg-white/10 mb-3" />
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

function DesktopOrganizationTimeline() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 65%'],
  });
  const lineProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div
      ref={timelineRef}
      className="hidden md:block relative pl-14 space-y-6 py-4"
    >
      {/* Static Background Rail */}
      <div
        aria-hidden="true"
        className="absolute left-4 top-6 bottom-6 w-px bg-purple-200 dark:bg-zinc-800/80"
      />
      {/* Scroll-Driven Glowing Progress Rail */}
      <motion.div
        aria-hidden="true"
        style={{ scaleY: lineProgress }}
        className="absolute left-4 top-6 bottom-6 w-px origin-top bg-gradient-to-b from-purple-600 via-violet-500 to-fuchsia-400 dark:from-purple-500 dark:via-fuchsia-400 dark:to-white shadow-[0_0_12px_rgba(147,51,234,0.5)]"
      />

      {organizations.map((item, index) => (
        <motion.div
          key={`${item.org}-${item.role}`}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 0.5,
            delay: index * 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative group"
        >
          {/* Timeline Node */}
          <div className="absolute -left-[45px] top-8 w-3.5 h-3.5 rounded-full bg-white dark:bg-zinc-900 border-2 border-purple-300 dark:border-zinc-600 group-hover:border-purple-600 dark:group-hover:border-purple-400 group-hover:bg-purple-600 dark:group-hover:bg-purple-500 group-hover:scale-125 transition-all duration-300 shadow-[0_0_0_4px_#ffffff] dark:shadow-[0_0_0_4px_#000000]" />

          <TiltSpotlightCard
            maxTilt={3}
            spotlightColor="rgba(168, 85, 247, 0.14)"
            className="p-8"
          >
            <div className="flex flex-row gap-3 items-center justify-between mb-3">
              <div>
                <h3 className="text-2xl font-bold text-zinc-900 dark:text-white group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors">
                  {item.role}
                </h3>
                <p className="text-lg text-zinc-600 dark:text-zinc-400 font-medium mt-1">
                  {item.org}
                </p>
              </div>
              <span className="font-mono text-xs text-purple-700 dark:text-purple-200/80 bg-purple-100/80 dark:bg-purple-500/10 px-3.5 py-1.5 rounded-full border border-purple-200 dark:border-purple-500/20">
                {item.period}
              </span>
            </div>

            <p className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
              {item.desc}
            </p>
          </TiltSpotlightCard>
        </motion.div>
      ))}
    </div>
  );
}

function VolunteerGrid({
  showAll,
  onToggle,
}: {
  showAll: boolean;
  onToggle: () => void;
}) {
  const initialVolunteers = volunteers.slice(0, 4);
  const extraVolunteers = volunteers.slice(4);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Initial 4 Cards (2 rows of 2) */}
      <div className="grid grid-cols-2 gap-3 sm:gap-5">
        {initialVolunteers.map((item, index) => (
          <VolunteerCard
            key={`${item.event}-${item.date}`}
            item={item}
            delay={index * 0.06}
          />
        ))}
      </div>

      {/* Smooth Height Accordion for Remaining Cards */}
      <AnimatePresence initial={false}>
        {showAll && (
          <motion.div
            key="extra-volunteers"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-2 gap-3 sm:gap-5 pt-3 sm:pt-5">
              {extraVolunteers.map((item, index) => (
                <VolunteerCard
                  key={`${item.event}-${item.date}`}
                  item={item}
                  delay={Math.min(index * 0.04, 0.24)}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LOAD MORE BUTTON */}
      <div className="mt-12 flex justify-center">
        <button
          type="button"
          onClick={onToggle}
          className="group flex items-center gap-2.5 px-6 py-3 rounded-full border border-purple-200 dark:border-white/10 bg-purple-50/80 dark:bg-zinc-900/60 hover:bg-purple-600 hover:border-purple-600 hover:text-white dark:hover:bg-white dark:hover:text-black text-xs font-mono tracking-widest uppercase text-zinc-700 dark:text-zinc-300 transition-all duration-300 cursor-pointer"
        >
          {showAll ? (
            <>
              Show Less
              <ChevronUp
                size={15}
                className="group-hover:-translate-y-0.5 transition-transform"
              />
            </>
          ) : (
            <>
              View All {volunteers.length} Experiences
              <ChevronDown
                size={15}
                className="group-hover:translate-y-0.5 transition-transform"
              />
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
}

function VolunteerCard({
  item,
  delay,
}: {
  item: (typeof volunteers)[number];
  delay: number;
}) {
  return (
    <TiltSpotlightCard
      maxTilt={4}
      spotlightColor="rgba(168, 85, 247, 0.15)"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
      className="p-4 sm:p-6 md:p-7 h-full"
    >
      <div className="flex flex-col h-full justify-between">
        <div>
          <div className="flex flex-wrap justify-between items-start mb-3.5 sm:mb-5 gap-2">
            <div className="p-2 sm:p-2.5 bg-purple-50 dark:bg-zinc-800/70 border border-purple-200/70 dark:border-white/10 rounded-xl text-purple-600 dark:text-purple-400 group-hover:scale-110 group-hover:bg-purple-600 group-hover:text-white dark:group-hover:bg-purple-500/20 dark:group-hover:text-purple-300 transition-all duration-300">
              <Heart size={16} className="sm:w-[18px] sm:h-[18px]" />
            </div>
            <span className="text-[10px] sm:text-[11px] font-mono text-zinc-600 dark:text-zinc-400 border border-purple-200/70 dark:border-white/10 px-2.5 py-1 rounded-full bg-purple-50/70 dark:bg-black/50 leading-tight">
              {item.date}
            </span>
          </div>

          <h3 className="text-sm sm:text-lg md:text-xl font-bold text-zinc-900 dark:text-white mb-1.5 sm:mb-2 leading-snug break-words group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors">
            {item.role}
          </h3>
          <p className="text-[11px] sm:text-xs md:text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-3 sm:mb-4 flex items-start sm:items-center gap-1.5">
            <MapPin
              size={12}
              className="text-purple-600 dark:text-purple-400/80 shrink-0 mt-0.5 sm:mt-0 sm:w-[13px] sm:h-[13px]"
            />
            <span className="leading-snug">{item.event}</span>
          </p>
        </div>

        <div>
          <div className="h-px w-full bg-purple-100 dark:bg-white/10 mb-3 sm:mb-4" />
          <p className="text-[11px] sm:text-xs md:text-sm text-zinc-600 dark:text-zinc-500 leading-relaxed group-hover:text-zinc-700 dark:group-hover:text-zinc-400 transition-colors">
            {item.desc}
          </p>
        </div>
      </div>
    </TiltSpotlightCard>
  );
}
