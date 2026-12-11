import React from 'react';
import { BUSINESS_CONFIG, EVENT_SERVICES } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ZimarLogo } from './ZimarLogo';
import { WhatsAppButton } from './WhatsAppButton';

export const Footer: React.FC = () => {
  const { t, lang } = useLanguage();
  const confirmedServices = EVENT_SERVICES.filter((s) => s.confirmed).slice(0, 6);

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#services', label: t.nav.services },
    { href: '#styles', label: t.nav.styles },
    { href: '#portfolio', label: t.nav.portfolio },
    { href: '#plan-event', label: t.nav.planEvent },
    { href: '#contact', label: t.nav.contact },
  ];

  const activeSocials = [
    BUSINESS_CONFIG.social.instagram.enabled && BUSINESS_CONFIG.social.instagram.url
      ? { label: BUSINESS_CONFIG.social.instagram.handle || 'Instagram', url: BUSINESS_CONFIG.social.instagram.url }
      : null,
    BUSINESS_CONFIG.social.facebook.enabled && BUSINESS_CONFIG.social.facebook.url
      ? { label: BUSINESS_CONFIG.social.facebook.label, url: BUSINESS_CONFIG.social.facebook.url }
      : null,
    BUSINESS_CONFIG.social.tiktok.enabled && BUSINESS_CONFIG.social.tiktok.url
      ? { label: BUSINESS_CONFIG.social.tiktok.label, url: BUSINESS_CONFIG.social.tiktok.url }
      : null,
  ].filter(Boolean) as Array<{ label: string; url: string }>;

  return (
    <footer className="w-full bg-[#0A0A0A] text-[#FAF8F3] pt-16 sm:pt-20 pb-10">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#FAF8F3]/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <ZimarLogo variant="light" size="lg" showTagline />
            <p
              className={`text-[#FAF8F3]/75 max-w-sm ${
                lang === 'ur'
                  ? 'font-urdu text-sm leading-loose'
                  : 'font-sans-body text-sm leading-relaxed'
              }`}
            >
              {lang === 'ur'
                ? BUSINESS_CONFIG.businessCategoryUrdu
                : BUSINESS_CONFIG.businessCategory}
            </p>
            <div className="pt-2">
              <WhatsAppButton
                context="general"
                source="footer"
                variant="ghost"
                size="sm"
              />
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3
              className={`text-[#D4B45C] mb-4 ${
                lang === 'ur'
                  ? 'font-urdu text-base'
                  : 'font-sans-body text-xs tracking-[0.2em] uppercase font-medium'
              }`}
            >
              {t.footer.quickNav}
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`text-[#FAF8F3]/80 hover:text-[#D4B45C] transition-colors ${
                      lang === 'ur' ? 'font-urdu text-sm' : 'font-sans-body text-sm'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Confirmed Services */}
          <div className="lg:col-span-3">
            <h3
              className={`text-[#D4B45C] mb-4 ${
                lang === 'ur'
                  ? 'font-urdu text-base'
                  : 'font-sans-body text-xs tracking-[0.2em] uppercase font-medium'
              }`}
            >
              {t.footer.servicesTitle}
            </h3>
            <ul className="space-y-2.5">
              {confirmedServices.map((srv) => (
                <li key={srv.id}>
                  <a
                    href="#services"
                    className={`text-[#FAF8F3]/80 hover:text-[#D4B45C] transition-colors ${
                      lang === 'ur' ? 'font-urdu text-sm' : 'font-sans-body text-sm'
                    }`}
                  >
                    {lang === 'ur' ? srv.titleUrdu : srv.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-3 space-y-3">
            <h3
              className={`text-[#D4B45C] mb-4 ${
                lang === 'ur'
                  ? 'font-urdu text-base'
                  : 'font-sans-body text-xs tracking-[0.2em] uppercase font-medium'
              }`}
            >
              {t.footer.connectTitle}
            </h3>

            <p className="font-display text-2xl text-[#FAF8F3] tabular-nums" dir="ltr">
              <a
                href={BUSINESS_CONFIG.callUrl}
                className="hover:text-[#D4B45C] transition-colors"
              >
                {BUSINESS_CONFIG.displayPhone}
              </a>
            </p>
            <p className="text-xs text-[#FAF8F3]/65 tabular-nums" dir="ltr">
              WhatsApp: {BUSINESS_CONFIG.internationalPhone}
            </p>

            {BUSINESS_CONFIG.completeAddress.trim() && (
              <p className="text-sm text-[#FAF8F3]/75 pt-1">
                {BUSINESS_CONFIG.completeAddress}
              </p>
            )}

            {activeSocials.length > 0 && (
              <div className="pt-2 flex flex-wrap gap-4">
                {activeSocials.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs tracking-[0.14em] uppercase text-[#D4B45C] hover:text-[#FAF8F3] transition-colors"
                  >
                    {soc.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Closing Urdu message & copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-start">
          <p dir="rtl" lang="ur" className="font-urdu text-base sm:text-lg text-[#D4B45C]">
            {t.footer.urduClosing}
          </p>
          <p className="font-sans-body text-xs text-[#FAF8F3]/55">
            © {new Date().getFullYear()} {BUSINESS_CONFIG.businessName}. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
};
