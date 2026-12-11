import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, ExternalLink, MapPin, Phone } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';
import { WhatsAppQRCode } from './WhatsAppQRCode';

export const ContactSection: React.FC = () => {
  const { t, lang } = useLanguage();
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2800);
  };

  const handleCopy = async (value: string, successLabel: string) => {
    try {
      await navigator.clipboard.writeText(value);
      triggerToast(successLabel);
    } catch {
      triggerToast(successLabel);
    }
  };

  const hasAddress = Boolean(BUSINESS_CONFIG.completeAddress.trim());
  const hasCity = Boolean(BUSINESS_CONFIG.city.trim());
  const hasServiceAreas = Boolean(BUSINESS_CONFIG.serviceAreas.trim());
  const hasHours = Boolean(BUSINESS_CONFIG.workingHours.trim());
  const hasEmail = Boolean(BUSINESS_CONFIG.businessEmail.trim());
  const hasMapEmbed = Boolean(BUSINESS_CONFIG.googleMapsEmbedUrl.trim());
  const hasDirections = Boolean(BUSINESS_CONFIG.googleMapsDirectionsUrl.trim());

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
    <section
      id="contact"
      className="w-full bg-[#F6F4EF] py-20 sm:py-28 border-b border-[#E5E2DA] relative"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Contact Details & Primary Actions */}
          <div className="lg:col-span-7">
            <p
              className={`text-[#B8963E] ${
                lang === 'ur'
                  ? 'font-urdu text-base'
                  : 'font-sans-body text-xs tracking-[0.22em] uppercase font-medium'
              }`}
            >
              {t.contact.eyebrow}
            </p>
            <h2
              className={`mt-3 text-[#0A0A0A] text-balance ${
                lang === 'ur'
                  ? 'font-urdu text-3xl sm:text-4xl leading-[1.8] font-semibold'
                  : 'font-display text-3xl sm:text-5xl leading-[1.12] font-medium'
              }`}
            >
              {t.contact.heading}
            </h2>
            <p
              className={`mt-4 text-[#6B6B6B] max-w-xl ${
                lang === 'ur'
                  ? 'font-urdu text-sm leading-loose'
                  : 'font-sans-body text-[15px] leading-relaxed'
              }`}
            >
              {t.contact.subheading}
            </p>

            {/* Primary Contact Details Card */}
            <div className="mt-8 bg-[#FFFFFF] border border-[#E5E2DA] p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-[#E5E2DA]">
                <div>
                  <span className="font-display text-2xl tracking-[0.22em] uppercase text-[#0A0A0A] font-semibold">
                    {BUSINESS_CONFIG.businessName}
                  </span>
                  <p
                    className={`mt-1 text-xs text-[#6B6B6B] ${
                      lang === 'ur' ? 'font-urdu' : 'font-sans-body tracking-wide'
                    }`}
                  >
                    {lang === 'ur'
                      ? BUSINESS_CONFIG.businessCategoryUrdu
                      : BUSINESS_CONFIG.businessCategory}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p
                    className={`text-[#6B6B6B] ${
                      lang === 'ur'
                        ? 'font-urdu text-xs'
                        : 'font-sans-body text-xs tracking-[0.14em] uppercase'
                    }`}
                  >
                    {t.contact.phoneLabel}
                  </p>
                  <p
                    className="mt-1 font-display text-2xl text-[#0A0A0A] tabular-nums font-medium"
                    dir="ltr"
                  >
                    {BUSINESS_CONFIG.displayPhone}
                  </p>
                </div>

                <div>
                  <p
                    className={`text-[#6B6B6B] ${
                      lang === 'ur'
                        ? 'font-urdu text-xs'
                        : 'font-sans-body text-xs tracking-[0.14em] uppercase'
                    }`}
                  >
                    {t.contact.whatsappLabel}
                  </p>
                  <p
                    className="mt-1 font-display text-2xl text-[#0A0A0A] tabular-nums font-medium"
                    dir="ltr"
                  >
                    {BUSINESS_CONFIG.internationalPhone}
                  </p>
                </div>
              </div>

              {/* Verified Optional Details (shown only when confirmed by owner) */}
              {(hasAddress || hasCity || hasServiceAreas || hasHours || hasEmail) && (
                <div className="pt-5 border-t border-[#E5E2DA] space-y-2.5 text-sm text-[#6B6B6B]">
                  {hasAddress && (
                    <p className="flex items-start gap-2.5 text-[#0A0A0A]">
                      <MapPin className="w-4 h-4 text-[#B8963E] mt-1 shrink-0" />
                      <span>{BUSINESS_CONFIG.completeAddress}</span>
                    </p>
                  )}
                  {hasCity && <p>City: {BUSINESS_CONFIG.city}</p>}
                  {hasServiceAreas && <p>Service Areas: {BUSINESS_CONFIG.serviceAreas}</p>}
                  {hasHours && <p>Hours: {BUSINESS_CONFIG.workingHours}</p>}
                  {hasEmail && <p>Email: {BUSINESS_CONFIG.businessEmail}</p>}
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-4 flex flex-wrap items-center gap-3">
                <WhatsAppButton
                  context="general"
                  source="contact_section"
                  variant="primary"
                  size="md"
                />

                <a
                  href={BUSINESS_CONFIG.callUrl}
                  className={`inline-flex items-center gap-2 px-5 py-3 border border-[#0A0A0A] bg-[#0A0A0A] text-[#FAF8F3] hover:bg-transparent hover:text-[#0A0A0A] transition-colors whitespace-nowrap shrink-0 ${
                    lang === 'ur'
                      ? 'font-urdu text-xs'
                      : 'font-sans-body text-xs tracking-[0.16em] uppercase font-medium'
                  }`}
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{t.cta.callNow}</span>
                </a>

                <button
                  type="button"
                  onClick={() =>
                    handleCopy(BUSINESS_CONFIG.displayPhone, t.contact.copiedPhone)
                  }
                  className={`inline-flex items-center gap-2 px-5 py-3 border border-[#E5E2DA] bg-[#FAF8F3] text-[#0A0A0A] hover:border-[#B8963E] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    lang === 'ur'
                      ? 'font-urdu text-xs'
                      : 'font-sans-body text-xs tracking-[0.16em] uppercase font-medium'
                  }`}
                >
                  <Copy className="w-3.5 h-3.5 text-[#B8963E]" />
                  <span>{t.cta.copyNumber}</span>
                </button>

                {hasAddress && (
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(BUSINESS_CONFIG.completeAddress, t.contact.copiedAddress)
                    }
                    className={`inline-flex items-center gap-2 px-5 py-3 border border-[#E5E2DA] bg-[#FAF8F3] text-[#0A0A0A] hover:border-[#B8963E] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      lang === 'ur'
                        ? 'font-urdu text-xs'
                        : 'font-sans-body text-xs tracking-[0.16em] uppercase font-medium'
                    }`}
                  >
                    <Copy className="w-3.5 h-3.5 text-[#B8963E]" />
                    <span>{t.cta.copyAddress}</span>
                  </button>
                )}

                {hasDirections && (
                  <a
                    href={BUSINESS_CONFIG.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-5 py-3 border border-[#E5E2DA] bg-[#FAF8F3] text-[#0A0A0A] hover:border-[#B8963E] transition-colors whitespace-nowrap shrink-0 ${
                      lang === 'ur'
                        ? 'font-urdu text-xs'
                        : 'font-sans-body text-xs tracking-[0.16em] uppercase font-medium'
                    }`}
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[#B8963E]" />
                    <span>{t.cta.getDirections}</span>
                  </a>
                )}
              </div>

              {activeSocials.length > 0 && (
                <div className="pt-4 border-t border-[#E5E2DA] flex flex-wrap items-center gap-4">
                  {activeSocials.map((soc) => (
                    <a
                      key={soc.label}
                      href={soc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs tracking-[0.14em] uppercase text-[#0A0A0A] hover:text-[#B8963E] transition-colors"
                    >
                      {soc.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* QR Code & Verified Map Column */}
          <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-6">
            <WhatsAppQRCode className="w-full sm:w-auto" />

            {hasMapEmbed && (
              <div className="w-full bg-[#FFFFFF] border border-[#E5E2DA] p-2">
                <iframe
                  title="Zimar Verified Location Map"
                  src={BUSINESS_CONFIG.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-64 border-0"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Confirmation Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-[#0A0A0A] text-[#FAF8F3] border border-[#B8963E] px-5 py-3 shadow-xl flex items-center gap-2.5 text-sm"
          >
            <Check className="w-4 h-4 text-[#D4B45C]" />
            <span className={lang === 'ur' ? 'font-urdu text-sm' : 'font-sans-body'}>
              {toastMessage}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
