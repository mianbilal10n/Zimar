import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';
import {
  buildWhatsAppLink,
  getContextualWhatsAppMessage,
  WhatsAppInquiryContext,
} from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';

export function trackWhatsAppClick(source: string, context: WhatsAppInquiryContext) {
  try {
    window.dispatchEvent(
      new CustomEvent('zimar_whatsapp_click', {
        detail: {
          source,
          context,
          timestamp: new Date().toISOString(),
        },
      })
    );
    const w = window as unknown as { dataLayer?: Array<Record<string, unknown>> };
    if (Array.isArray(w.dataLayer)) {
      w.dataLayer.push({
        event: 'whatsapp_inquiry_click',
        inquiry_source: source,
        inquiry_context: context,
      });
    }
  } catch {
    // Ignore analytics errors
  }
}

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M20.52 3.48A11.82 11.82 0 0 0 12.04 0C5.47 0 .12 5.35.12 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.75 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.45-8.42ZM12.05 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.22-3.73.98 1-3.64-.24-.37a9.87 9.87 0 0 1-1.52-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 0 1 2.89 7c0 5.45-4.44 9.88-9.89 9.88Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.22 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
  </svg>
);

interface WhatsAppButtonProps {
  context?: WhatsAppInquiryContext;
  detail?: string;
  customMessage?: string;
  source?: string;
  variant?: 'primary' | 'outline' | 'dark' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onBeforeOpen?: () => boolean;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  context = 'general',
  detail,
  customMessage,
  source = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  onBeforeOpen,
}) => {
  const { lang, t } = useLanguage();
  const prefersReduced = useReducedMotion();

  const message = customMessage || getContextualWhatsAppMessage(context, detail, lang);
  const href = buildWhatsAppLink(message);

  const variantClasses = {
    primary:
      'bg-[#B8963E] text-[#FFFFFF] hover:bg-[#D4B45C] hover:text-[#0A0A0A] border border-[#B8963E] hover:border-[#D4B45C]',
    dark: 'bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#B8963E] hover:text-[#FFFFFF] border border-[#0A0A0A] hover:border-[#B8963E]',
    outline:
      'bg-transparent text-[#0A0A0A] border border-[#B8963E] hover:bg-[#B8963E] hover:text-[#FFFFFF]',
    ghost:
      'bg-transparent text-[#FAF8F3] border border-[#D4B45C]/80 hover:bg-[#B8963E] hover:border-[#B8963E] hover:text-[#FFFFFF]',
  }[variant];

  const sizeClasses = {
    sm: 'px-4 py-2 text-[11px] tracking-[0.14em]',
    md: 'px-6 py-3 text-xs tracking-[0.16em]',
    lg: 'px-8 py-3.5 text-xs tracking-[0.18em]',
  }[size];

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={prefersReduced ? undefined : { y: -1 }}
      whileTap={prefersReduced ? undefined : { scale: 0.99 }}
      transition={{ duration: 0.18 }}
      onClick={(e) => {
        if (onBeforeOpen && !onBeforeOpen()) {
          e.preventDefault();
          return;
        }
        trackWhatsAppClick(source, context);
      }}
      className={`inline-flex items-center justify-center gap-2.5 font-sans-body font-medium uppercase whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8963E] ${variantClasses} ${sizeClasses} ${className}`}
    >
      <WhatsAppIcon className="w-4 h-4 shrink-0" />
      <span className={lang === 'ur' ? 'font-urdu normal-case tracking-normal text-sm leading-none' : ''}>
        {t.cta.whatsapp}
      </span>
    </motion.a>
  );
};

export const FloatingWhatsAppButton: React.FC = () => {
  const { lang, t, isRtl } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [showGreeting, setShowGreeting] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!dismissed) {
        setShowGreeting(true);
      }
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [dismissed]);

  const href = buildWhatsAppLink(getContextualWhatsAppMessage('general', undefined, lang));

  return (
    <div
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <AnimatePresence>
        {showGreeting && !dismissed && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="relative max-w-[260px] sm:max-w-[290px] bg-[#FFFFFF] border border-[#E5E2DA] shadow-lg p-3.5 text-[#0A0A0A]"
          >
            <button
              type="button"
              onClick={() => {
                setDismissed(true);
                setShowGreeting(false);
              }}
              aria-label={t.floating.dismiss}
              className="absolute top-2 right-2 p-1 text-[#6B6B6B] hover:text-[#0A0A0A] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('floating_greeting', 'general')}
              className={`block pr-5 text-xs leading-relaxed text-[#0A0A0A] hover:text-[#B8963E] transition-colors ${
                lang === 'ur' ? 'font-urdu text-sm leading-loose text-right' : 'font-sans-body'
              }`}
            >
              {t.floating.greeting}
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative flex items-center justify-center">
        {!prefersReduced && (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#25D366]/35 animate-ping"
            style={{ animationDuration: '2.6s' }}
          />
        )}
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.cta.whatsapp}
          onClick={() => trackWhatsAppClick('floating_button', 'general')}
          className="relative w-14 h-14 sm:w-15 sm:h-15 rounded-full bg-[#25D366] text-[#FFFFFF] shadow-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
        >
          <WhatsAppIcon className="w-7 h-7" />
        </a>
      </div>
    </div>
  );
};
