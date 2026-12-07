'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useSpring, useMotionValue, AnimatePresence } from 'framer-motion';
import {
  Copy,
  Check,
  Mail,
  Send,
  FileDown,
  ArrowUpRight,
  ArrowUp,
  MessageCircle,
} from 'lucide-react';

// === KONFIGURASI KONTAK & SOSIAL MEDIA ===
// Ganti link bertanda DUMMY di bawah ini dengan akun & file CV aslimu nanti.
const CONTACT_CONFIG = {
  email: 'muhammadfatih1629@gmail.com',
  // Isi dengan path file di folder public/, contoh: "/CV-Fatih-2026.pdf" (kosongkan jika belum ada)
  cvUrl: '',
  socials: [
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/muhammad-fatih-adriansyah-720095342/',
      isDummy: false,
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/fatih.adriansyah/',
      isDummy: false,
    },
    {
      name: 'WhatsApp',
      href: 'https://wa.me/6281234567890', // DUMMY - Ganti dengan nomor WhatsApp asli
      isDummy: true,
    },
    {
      name: 'GitHub',
      href: 'https://github.com/fatihadriansyah',
      isDummy: false,
    },
    {
      name: 'TikTok',
      href: 'https://www.tiktok.com/@fatih_dummy', // DUMMY - Ganti dengan username TikTok asli
      isDummy: true,
    },
    {
      name: 'Behance',
      href: 'https://www.behance.net/fatih_dummy', // DUMMY - Ganti dengan username Behance asli
      isDummy: true,
    },
  ],
};

export default function ContactFooter() {
  const [time, setTime] = useState('');
  const [copied, setCopied] = useState(false);
  const [cvNotice, setCvNotice] = useState(false);

  // Contact Form State
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'sent'>('idle');

  // Jakarta Live Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
        })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(CONTACT_CONFIG.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleCvClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!CONTACT_CONFIG.cvUrl) {
      e.preventDefault();
      setCvNotice(true);
      setTimeout(() => setCvNotice(false), 3200);
    }
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) return;

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\nMessage:\n${message.trim()}`
    );

    window.location.href = `mailto:${CONTACT_CONFIG.email}?subject=${subject}&body=${body}`;
    setFormStatus('sent');
  };

  const handleResetForm = () => {
    setName('');
    setSenderEmail('');
    setMessage('');
    setFormStatus('idle');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappSocial = CONTACT_CONFIG.socials.find(
    (s) => s.name === 'WhatsApp'
  );

  return (
    <footer className="relative w-full bg-gradient-to-b from-[#FAF8FF] to-[#F3ECFF] dark:from-zinc-950 dark:to-black text-zinc-900 dark:text-white pt-28 pb-14 px-6 md:pl-10 md:pr-20 lg:pr-24 2xl:px-10 overflow-hidden border-t border-purple-200/60 dark:border-white/10 transition-colors duration-500">
      {/* Ambient Background Glow (zero blur filter cost) */}
      <div
        aria-hidden="true"
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[480px] bg-[radial-gradient(circle,rgba(192,132,252,0.28)_0%,transparent_66%)] dark:bg-[radial-gradient(circle,rgba(147,51,234,0.18)_0%,transparent_66%)] rounded-full pointer-events-none"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* TOP CTA + QUICK CONTACT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT COLUMN: HEADLINE & DIRECT ACTIONS */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="h-px w-8 bg-purple-600 dark:bg-purple-500" />
              <span className="text-purple-600 dark:text-purple-400 font-mono text-xs tracking-[0.25em] uppercase">
                What&apos;s Next?
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.65,
                delay: 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tighter leading-[0.95] mb-6"
            >
              Let&apos;s work{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 via-purple-500 to-zinc-900 dark:from-purple-400 dark:to-white">
                together.
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base max-w-md font-light leading-relaxed mb-9"
            >
              Available for photography projects, graphic design collaborations,
              short-form video editing, and creative internships.
            </motion.p>

            {/* MAGNETIC COPY EMAIL BUTTON */}
            <div className="w-full mb-5">
              <MagneticButton onClick={handleCopy} copied={copied} />
            </div>

            {/* SECONDARY ACTION BUTTONS */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${CONTACT_CONFIG.email}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-purple-200 dark:border-white/15 bg-white/85 dark:bg-zinc-900/70 hover:bg-zinc-900 hover:border-zinc-900 hover:text-white dark:hover:bg-white dark:hover:text-black text-xs font-mono tracking-wider uppercase text-zinc-700 dark:text-zinc-200 transition-all duration-300 shadow-sm"
              >
                <Mail size={14} />
                Send Email
              </a>

              {whatsappSocial && (
                <a
                  href={whatsappSocial.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-purple-200 dark:border-white/15 bg-white/85 dark:bg-zinc-900/70 hover:border-emerald-500 hover:bg-emerald-500/10 hover:text-emerald-700 dark:hover:text-emerald-300 text-xs font-mono tracking-wider uppercase text-zinc-700 dark:text-zinc-200 transition-all duration-300 shadow-sm"
                >
                  <MessageCircle size={14} />
                  WhatsApp
                </a>
              )}

              <a
                href={CONTACT_CONFIG.cvUrl || '#contact'}
                download={Boolean(CONTACT_CONFIG.cvUrl)}
                onClick={handleCvClick}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-purple-300 dark:border-purple-500/30 bg-purple-100/80 dark:bg-purple-500/10 hover:bg-purple-600 hover:text-white text-xs font-mono tracking-wider uppercase text-purple-700 dark:text-purple-300 transition-all duration-300 shadow-sm"
              >
                <FileDown size={14} />
                Download CV
              </a>
            </div>

            <AnimatePresence>
              {cvNotice && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="mt-3 text-xs font-mono text-purple-700 dark:text-purple-300/90"
                >
                  Placeholder CV aktif — tambahkan file PDF &amp; isi{' '}
                  <code>cvUrl</code> di <code>ContactFooter.tsx</code>.
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* RIGHT COLUMN: INTERACTIVE DIRECT MESSAGE FORM */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.6,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-6 w-full rounded-3xl border border-purple-200/80 dark:border-white/10 bg-white/95 dark:bg-zinc-900/75 p-6 sm:p-8 shadow-[0_14px_40px_rgba(124,58,237,0.08)] dark:shadow-none"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white">
                  Send a Message
                </h3>
                <p className="text-xs text-zinc-500 font-mono mt-1">
                  {`// Opens your email client with pre-filled details`}
                </p>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-purple-600 dark:bg-purple-500 shadow-[0_0_12px_rgba(168,85,247,0.85)]" />
            </div>

            <AnimatePresence mode="wait">
              {formStatus === 'sent' ? (
                <motion.div
                  key="sent-state"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-500/20 border border-purple-300 dark:border-purple-500/40 text-purple-600 dark:text-purple-300 flex items-center justify-center mx-auto">
                    <Check size={22} />
                  </div>
                  <h4 className="text-xl font-bold text-zinc-900 dark:text-white">
                    Email Draft Prepared
                  </h4>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-sm mx-auto">
                    Your mail app should open with your message addressed to{' '}
                    <span className="text-zinc-900 dark:text-white font-medium">
                      {CONTACT_CONFIG.email}
                    </span>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="mt-2 px-5 py-2.5 rounded-full border border-purple-200 dark:border-white/15 bg-white dark:bg-black/50 text-xs font-mono uppercase tracking-wider text-zinc-700 dark:text-zinc-300 hover:bg-purple-600 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer"
                  >
                    Write Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form-state"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleFormSubmit}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] font-mono uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-2"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full rounded-xl border border-purple-200/80 dark:border-white/10 bg-white dark:bg-black/50 px-4 py-3 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-purple-500 transition-colors cursor-text"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[11px] font-mono uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-2"
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="john@example.com"
                        className="w-full rounded-xl border border-purple-200/80 dark:border-white/10 bg-white dark:bg-black/50 px-4 py-3 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-purple-500 transition-colors cursor-text"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] font-mono uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-2"
                    >
                      Project / Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your project, timeline, or collaboration idea..."
                      className="w-full rounded-xl border border-purple-200/80 dark:border-white/10 bg-white dark:bg-black/50 px-4 py-3 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-purple-500 transition-colors resize-none cursor-text"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-zinc-900 text-white hover:bg-purple-600 dark:bg-white dark:text-black dark:hover:bg-purple-500 dark:hover:text-white px-6 py-3.5 text-sm font-bold tracking-wide transition-all duration-300 cursor-pointer shadow-sm"
                  >
                    <span>Send Message</span>
                    <Send size={16} />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* SOCIAL LINKS ROW */}
        <div className="mt-20 pt-8 border-t border-purple-200/70 dark:border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex flex-wrap items-center gap-3">
            {CONTACT_CONFIG.socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-purple-200/80 dark:border-white/10 bg-white/80 dark:bg-zinc-900/50 hover:border-purple-600 dark:hover:border-white/30 hover:bg-purple-600 hover:text-white dark:hover:bg-white dark:hover:text-black text-xs font-medium text-zinc-700 dark:text-zinc-300 transition-all duration-300 shadow-sm"
              >
                <span>{social.name}</span>
                <ArrowUpRight
                  size={13}
                  className="text-zinc-400 group-hover:text-white dark:group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-600 hover:text-purple-600 dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <span className="p-2 rounded-full border border-purple-200 dark:border-white/15 bg-white/80 dark:bg-zinc-900/60">
              <ArrowUp size={13} />
            </span>
          </button>
        </div>

        {/* BOTTOM META BAR */}
        <div className="mt-8 pt-6 border-t border-purple-200/50 dark:border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-zinc-500 text-xs font-mono">
          <span>© 2026 Fatih Portfolio</span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Jakarta, IDN — {time || '--:--'}
          </span>
        </div>
      </div>
    </footer>
  );
}

// === MAGNETIC COPY EMAIL BUTTON ===
function MagneticButton({
  onClick,
  copied,
}: {
  onClick: () => void;
  copied: boolean;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 16, stiffness: 180, mass: 0.15 };
  const mouseX = useSpring(x, springConfig);
  const mouseY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const center = { x: left + width / 2, y: top + height / 2 };
    x.set((e.clientX - center.x) * 0.28);
    y.set((e.clientY - center.y) * 0.28);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type="button"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{ x: mouseX, y: mouseY }}
      className="relative group inline-flex items-center justify-center gap-3 bg-zinc-900 text-white dark:bg-white dark:text-black px-6 py-4 md:px-8 md:py-5 rounded-full text-xs sm:text-sm md:text-base font-bold hover:scale-[1.03] transition-transform duration-300 max-w-full overflow-hidden cursor-pointer shadow-[0_10px_28px_rgba(88,28,135,0.18)] dark:shadow-[0_0_24px_rgba(255,255,255,0.16)]"
    >
      <span className="relative z-10 flex items-center gap-2.5 truncate">
        {copied ? (
          <>
            Email Copied!{' '}
            <Check size={17} className="text-emerald-400 dark:text-emerald-600 shrink-0" />
          </>
        ) : (
          <>
            <span className="truncate">{CONTACT_CONFIG.email}</span>
            <Copy size={17} className="shrink-0" />
          </>
        )}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-purple-500 rounded-full scale-0 group-hover:scale-150 transition-transform duration-500 z-0 opacity-25"
      />
    </motion.button>
  );
}
