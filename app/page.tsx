'use client';

import { usePortfolioTheme } from '@/lib/usePortfolioTheme';

import Navbar from '@/components/Navbar';
import SectionProgressDock from '@/components/SectionProgressDock';
import HeroSection from '@/components/HeroSection';
import AboutMe from '@/components/AboutMe';
import SkillsGrid from '@/components/SkillsGrid';
import Experience from '@/components/Experience';
import SoftwareSkills from '@/components/SoftwareSkills';
import CreativeShowcase from '@/components/CreativeShowcase';
import ContactFooter from '@/components/ContactFooter';
import CustomCursor from '@/components/CustomCursor';

export default function Home() {
  const { theme, isDark, toggleTheme } = usePortfolioTheme();

  return (
    <main
      className={`${
        isDark ? 'dark ' : ''
      }flex min-h-screen flex-col bg-white dark:bg-black text-zinc-900 dark:text-white md:cursor-none selection:bg-purple-500 selection:text-white transition-colors duration-300`}
    >
      <CustomCursor theme={theme} />

      {/* FLOATING STICKY GLASSMORPHIC NAVBAR WITH THEME TOGGLE */}
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      {/* RIGHT-SIDE iOS GLASSMORPHISM SECTION PROGRESS DOCK */}
      <SectionProgressDock />

      {/* 1. SPLIT HERO SECTION */}
      <HeroSection />

      {/* 2. ABOUT ME + INTERACTIVE LANYARD */}
      <div id="about" className="scroll-mt-24">
        <AboutMe />
      </div>

      {/* 3. SKILL SET */}
      <div id="skills" className="scroll-mt-24">
        <SkillsGrid />
      </div>

      {/* 4. JOURNEY & MILESTONES */}
      <div id="experience" className="scroll-mt-24">
        <Experience />
      </div>

      {/* 5. TECHNICAL STACK */}
      <div id="stack" className="scroll-mt-24">
        <SoftwareSkills />
      </div>

      {/* 6. CREATIVE SHOWCASE */}
      <div id="showcase" className="scroll-mt-24">
        <CreativeShowcase />
      </div>

      {/* 7. CONTACT US */}
      <div id="contact" className="scroll-mt-24">
        <ContactFooter />
      </div>
    </main>
  );
}
