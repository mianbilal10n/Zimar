import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ZimarLogo } from './ZimarLogo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { WhatsAppButton } from './WhatsAppButton';
import { useLanguage } from '../context/LanguageContext';

export const Navbar: React.FC = () => {
  const { t, lang } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#services', label: t.nav.services },
    { href: '#styles', label: t.nav.styles },
    { href: '#portfolio', label: t.nav.portfolio },
    { href: '#plan-event', label: t.nav.planEvent },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF8F3]/92 backdrop-blur-md border-b border-[#E5E2DA] shadow-[0_4px_24px_rgba(10,10,10,0.04)]'
          : 'bg-[#FAF8F3] border-b border-[#E5E2DA]/70'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8963E]"
          aria-label="Zimar Home"
        >
          <ZimarLogo variant="dark" size="sm" />
        </a>

        {/* Zone 2: Horizontal Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-6"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative py-1 text-[#0A0A0A]/85 hover:text-[#B8963E] transition-colors whitespace-nowrap shrink-0 group ${
                lang === 'ur'
                  ? 'font-urdu text-sm leading-none'
                  : 'font-sans-body text-[13px] tracking-[0.08em] uppercase font-normal'
              }`}
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 w-full h-px bg-[#B8963E] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Primary WhatsApp CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <LanguageSwitcher className="hidden sm:inline-flex" />
          <div className="hidden md:block">
            <WhatsAppButton
              context="general"
              source="navbar"
              variant="primary"
              size="sm"
            />
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="xl:hidden p-2.5 border border-[#E5E2DA] bg-[#FFFFFF] text-[#0A0A0A] hover:border-[#B8963E] hover:text-[#B8963E] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden bg-[#FAF8F3] border-b border-[#E5E2DA] px-5 py-6"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-2 border-b border-[#E5E2DA]/60 text-[#0A0A0A] hover:text-[#B8963E] transition-colors ${
                    lang === 'ur'
                      ? 'font-urdu text-base'
                      : 'font-sans-body text-sm tracking-[0.1em] uppercase'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <LanguageSwitcher />
              <WhatsAppButton
                context="general"
                source="mobile_drawer"
                variant="primary"
                size="md"
                className="w-full sm:w-auto"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
