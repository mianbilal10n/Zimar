import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Calendar, Check, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { BUSINESS_CONFIG, SIGNATURE_EVENT_STYLES } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';

interface EventPlannerProps {
  preselectedEventType?: string;
  preselectedStyle?: string;
}

const STYLE_IMAGES: Record<string, string> = {
  'Royal Elegance': SIGNATURE_EVENT_STYLES[0].image,
  'Floral Romance': SIGNATURE_EVENT_STYLES[1].image,
  'Traditional Pakistani': SIGNATURE_EVENT_STYLES[2].image,
  'Modern Minimal': SIGNATURE_EVENT_STYLES[3].image,
  'Customized Theme': BUSINESS_CONFIG.images.venueAfter,
};

function generateICSFile(eventType: string, eventDate: string, location: string, style: string) {
  if (!eventDate) return;
  const cleanDate = eventDate.replace(/-/g, '');
  const nextDayObj = new Date(eventDate + 'T00:00:00');
  nextDayObj.setDate(nextDayObj.getDate() + 1);
  const yyyy = nextDayObj.getFullYear();
  const mm = String(nextDayObj.getMonth() + 1).padStart(2, '0');
  const dd = String(nextDayObj.getDate()).padStart(2, '0');
  const nextDate = `${yyyy}${mm}${dd}`;

  const now = new Date();
  const stamp = now.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Zimar Events//Event Date Reminder//EN',
    'BEGIN:VEVENT',
    `UID:zimar-${cleanDate}-${Date.now()}@zimar`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${cleanDate}`,
    `DTEND;VALUE=DATE:${nextDate}`,
    `SUMMARY:Zimar Celebration Inquiry — ${eventType}`,
    `DESCRIPTION:Event Style: ${style || 'To be discussed'}\\nContact Zimar on WhatsApp: ${BUSINESS_CONFIG.internationalPhone}`,
    `LOCATION:${location || 'Venue to be confirmed'}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `zimar-${eventType.toLowerCase().replace(/\s+/g, '-')}-${cleanDate}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export const EventPlanner: React.FC<EventPlannerProps> = ({
  preselectedEventType,
  preselectedStyle,
}) => {
  const { t, lang, isRtl } = useLanguage();
  const prefersReduced = useReducedMotion();

  const [step, setStep] = useState(0);
  const [eventType, setEventType] = useState<string>('Wedding');
  const [eventDate, setEventDate] = useState<string>('');
  const [guestCount, setGuestCount] = useState<string>('100–200');
  const [eventStyle, setEventStyle] = useState<string>('Royal Elegance');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [cityOrVenue, setCityOrVenue] = useState('');
  const [requirements, setRequirements] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (preselectedEventType) {
      setEventType(preselectedEventType);
    }
  }, [preselectedEventType]);

  useEffect(() => {
    if (preselectedStyle) {
      setEventStyle(preselectedStyle);
    }
  }, [preselectedStyle]);

  const progressPercent = ((step + 1) / 5) * 100;
  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;

  const validateCurrentStep = () => {
    setErrorMsg('');
    if (step === 0 && !eventType) {
      setErrorMsg(t.planner.form.validationError);
      return false;
    }
    if (step === 2 && !guestCount) {
      setErrorMsg(t.planner.form.validationError);
      return false;
    }
    if (step === 3 && !eventStyle) {
      setErrorMsg(t.planner.form.validationError);
      return false;
    }
    if (step === 4 && (!fullName.trim() || !phone.trim())) {
      setErrorMsg(t.planner.form.contactValidationError);
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (validateCurrentStep()) {
      setStep((s) => Math.min(4, s + 1));
    }
  };

  const handlePrev = () => {
    setErrorMsg('');
    setStep((s) => Math.max(0, s - 1));
  };

  const buildPlannerWhatsAppMessage = () => {
    if (lang === 'ur') {
      return [
        'السلام علیکم زیمار! میں اپنی آنے والی تقریب کے بارے میں معلومات حاصل کرنا چاہتا/چاہتی ہوں:',
        `• تقریب کی قسم: ${eventType}`,
        `• متوقع تاریخ: ${eventDate || 'ابھی حتمی نہیں'}`,
        `• مہمانوں کی تعداد: ${guestCount}`,
        `• پسندیدہ اسٹائل: ${eventStyle}`,
        `• نام: ${fullName || '-'}`,
        `• فون نمبر: ${phone || '-'}`,
        `• شہر / وینیو: ${cityOrVenue || 'ابھی حتمی نہیں'}`,
        requirements.trim() ? `• اضافی تفصیلات: ${requirements.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n');
    }

    return [
      'Assalam-o-Alaikum Zimar! I would like to discuss styling and decoration for an upcoming celebration:',
      `• Event Type: ${eventType}`,
      `• Preferred Date: ${eventDate || 'Not finalized yet'}`,
      `• Estimated Guest Count: ${guestCount}`,
      `• Preferred Style: ${eventStyle}`,
      `• Name: ${fullName || '-'}`,
      `• Phone: ${phone || '-'}`,
      `• City / Venue: ${cityOrVenue || 'To be confirmed'}`,
      requirements.trim() ? `• Additional Notes: ${requirements.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const todayISO = new Date().toISOString().split('T')[0];

  return (
    <section
      id="plan-event"
      className="w-full bg-[#F6F4EF] py-20 sm:py-28 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <p
            className={`text-[#B8963E] ${
              lang === 'ur'
                ? 'font-urdu text-base'
                : 'font-sans-body text-xs tracking-[0.22em] uppercase font-medium'
            }`}
          >
            {t.planner.eyebrow}
          </p>
          <h2
            className={`mt-3 text-[#0A0A0A] text-balance ${
              lang === 'ur'
                ? 'font-urdu text-3xl sm:text-4xl leading-[1.8] font-semibold'
                : 'font-display text-3xl sm:text-5xl leading-[1.12] font-medium'
            }`}
          >
            {t.planner.heading}
          </h2>
          <p
            className={`mt-4 text-[#6B6B6B] ${
              lang === 'ur'
                ? 'font-urdu text-sm leading-loose'
                : 'font-sans-body text-[15px] leading-relaxed'
            }`}
          >
            {t.planner.subheading}
          </p>
        </div>

        {/* Inline 5-Step Planner Card */}
        <div className="mt-12 bg-[#FFFFFF] border border-[#E5E2DA] p-6 sm:p-10">
          {/* Step indicators + animated progress bar */}
          <div>
            <div className="grid grid-cols-5 gap-2 mb-4">
              {t.planner.steps.map((label, idx) => {
                const isActive = idx === step;
                const isDone = idx < step;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => {
                      if (idx <= step) {
                        setErrorMsg('');
                        setStep(idx);
                      }
                    }}
                    className={`text-start pb-2 transition-colors ${
                      idx <= step ? 'cursor-pointer' : 'cursor-default opacity-60'
                    }`}
                  >
                    <span className="block font-display text-xs sm:text-sm text-[#B8963E] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span
                      className={`hidden sm:block mt-0.5 truncate ${
                        lang === 'ur'
                          ? 'font-urdu text-xs'
                          : 'font-sans-body text-[11px] tracking-[0.08em] uppercase'
                      } ${isActive || isDone ? 'text-[#0A0A0A] font-medium' : 'text-[#6B6B6B]'}`}
                    >
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="w-full h-1 bg-[#E5E2DA] overflow-hidden">
              <motion.div
                className="h-full bg-[#B8963E]"
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: prefersReduced ? 0 : 0.35, ease: 'easeOut' }}
              />
            </div>
          </div>

          {/* Step Content */}
          <div className="mt-8 min-h-[290px]">
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div
                  key="step-0"
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                >
                  <h3
                    className={`text-[#0A0A0A] mb-5 ${
                      lang === 'ur'
                        ? 'font-urdu text-xl font-semibold'
                        : 'font-editorial text-xl sm:text-2xl font-medium'
                    }`}
                  >
                    {t.planner.steps[0]}
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    {t.planner.eventTypes.map((typeOption) => {
                      const active = eventType === typeOption;
                      return (
                        <button
                          key={typeOption}
                          type="button"
                          onClick={() => setEventType(typeOption)}
                          aria-pressed={active}
                          className={`px-4 py-3.5 border text-start transition-colors flex items-center justify-between gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8963E] ${
                            active
                              ? 'border-[#B8963E] bg-[#FAF8F3] text-[#0A0A0A]'
                              : 'border-[#E5E2DA] bg-[#FFFFFF] text-[#6B6B6B] hover:border-[#B8963E]/60 hover:text-[#0A0A0A]'
                          }`}
                        >
                          <span
                            className={
                              lang === 'ur'
                                ? 'font-urdu text-sm'
                                : 'font-sans-body text-sm font-medium'
                            }
                          >
                            {typeOption}
                          </span>
                          {active && <Check className="w-4 h-4 text-[#B8963E] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="max-w-lg"
                >
                  <h3
                    className={`text-[#0A0A0A] mb-2 ${
                      lang === 'ur'
                        ? 'font-urdu text-xl font-semibold'
                        : 'font-editorial text-xl sm:text-2xl font-medium'
                    }`}
                  >
                    {t.planner.steps[1]}
                  </h3>
                  <p
                    className={`text-[#6B6B6B] mb-6 ${
                      lang === 'ur' ? 'font-urdu text-sm' : 'font-sans-body text-sm'
                    }`}
                  >
                    {t.planner.form.dateHelper}
                  </p>

                  <label
                    htmlFor="zimar-event-date"
                    className={`block mb-2 text-[#0A0A0A] ${
                      lang === 'ur'
                        ? 'font-urdu text-sm'
                        : 'font-sans-body text-xs tracking-[0.12em] uppercase font-medium'
                    }`}
                  >
                    {t.planner.form.dateLabel}
                  </label>
                  <div className="relative flex items-center">
                    <Calendar className="w-4 h-4 text-[#B8963E] absolute left-3.5 pointer-events-none" />
                    <input
                      id="zimar-event-date"
                      type="date"
                      min={todayISO}
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full pl-11 pr-4 py-3 border border-[#E5E2DA] bg-[#FAF8F3] text-[#0A0A0A] font-sans-body text-sm focus:border-[#B8963E] focus:outline-none"
                    />
                  </div>

                  {eventDate && (
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 p-4 border border-[#E5E2DA] bg-[#FAF8F3]">
                      <span className="text-sm text-[#0A0A0A] font-sans-body tabular-nums">
                        {new Date(eventDate + 'T00:00:00').toLocaleDateString(
                          lang === 'ur' ? 'ur-PK' : 'en-US',
                          { year: 'numeric', month: 'long', day: 'numeric' }
                        )}
                      </span>
                      <button
                        type="button"
                        onClick={() => generateICSFile(eventType, eventDate, cityOrVenue, eventStyle)}
                        className={`inline-flex items-center gap-2 px-4 py-2 border border-[#B8963E] text-[#0A0A0A] hover:bg-[#B8963E] hover:text-[#FFFFFF] transition-colors cursor-pointer ${
                          lang === 'ur'
                            ? 'font-urdu text-xs'
                            : 'font-sans-body text-xs tracking-[0.12em] uppercase font-medium'
                        }`}
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{t.cta.saveDate}</span>
                      </button>
                    </div>
                  )}
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                >
                  <h3
                    className={`text-[#0A0A0A] mb-5 ${
                      lang === 'ur'
                        ? 'font-urdu text-xl font-semibold'
                        : 'font-editorial text-xl sm:text-2xl font-medium'
                    }`}
                  >
                    {t.planner.steps[2]}
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                    {t.planner.guestOptions.map((option) => {
                      const active = guestCount === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setGuestCount(option)}
                          aria-pressed={active}
                          className={`px-4 py-4 border text-start transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                            active
                              ? 'border-[#B8963E] bg-[#FAF8F3] text-[#0A0A0A]'
                              : 'border-[#E5E2DA] bg-[#FFFFFF] text-[#6B6B6B] hover:border-[#B8963E]/60 hover:text-[#0A0A0A]'
                          }`}
                        >
                          <span
                            className={`tabular-nums ${
                              lang === 'ur' ? 'font-urdu text-sm' : 'font-sans-body text-sm font-medium'
                            }`}
                          >
                            {option}
                          </span>
                          {active && <Check className="w-4 h-4 text-[#B8963E] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                >
                  <h3
                    className={`text-[#0A0A0A] mb-5 ${
                      lang === 'ur'
                        ? 'font-urdu text-xl font-semibold'
                        : 'font-editorial text-xl sm:text-2xl font-medium'
                    }`}
                  >
                    {t.planner.steps[3]}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                    {t.planner.styleOptions.map((styleOpt) => {
                      const active = eventStyle === styleOpt.id || eventStyle === styleOpt.label;
                      const imgSrc = STYLE_IMAGES[styleOpt.id] || BUSINESS_CONFIG.images.heroStage;
                      return (
                        <button
                          key={styleOpt.id}
                          type="button"
                          onClick={() => setEventStyle(styleOpt.label)}
                          aria-pressed={active}
                          className={`border text-start overflow-hidden transition-colors flex flex-col cursor-pointer ${
                            active
                              ? 'border-[#B8963E] bg-[#FAF8F3]'
                              : 'border-[#E5E2DA] bg-[#FFFFFF] hover:border-[#B8963E]/60'
                          }`}
                        >
                          <div className="aspect-[4/3] w-full bg-[#F6F4EF] overflow-hidden">
                            <img
                              src={imgSrc}
                              alt={styleOpt.label}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover object-center"
                            />
                          </div>
                          <div className="p-3.5">
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`text-[#0A0A0A] ${
                                  lang === 'ur'
                                    ? 'font-urdu text-sm font-semibold'
                                    : 'font-editorial text-base font-medium'
                                }`}
                              >
                                {styleOpt.label}
                              </span>
                              {active && <Check className="w-4 h-4 text-[#B8963E] shrink-0" />}
                            </div>
                            <p
                              className={`mt-1 text-[#6B6B6B] ${
                                lang === 'ur' ? 'font-urdu text-xs' : 'font-sans-body text-xs'
                              }`}
                            >
                              {styleOpt.note}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step-4"
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                >
                  <div className="lg:col-span-7 space-y-4">
                    <h3
                      className={`text-[#0A0A0A] mb-3 ${
                        lang === 'ur'
                          ? 'font-urdu text-xl font-semibold'
                          : 'font-editorial text-xl sm:text-2xl font-medium'
                      }`}
                    >
                      {t.planner.steps[4]}
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="planner-name"
                          className={`block mb-1.5 text-[#0A0A0A] ${
                            lang === 'ur'
                              ? 'font-urdu text-sm'
                              : 'font-sans-body text-xs tracking-[0.1em] uppercase font-medium'
                          }`}
                        >
                          {t.planner.form.nameLabel} *
                        </label>
                        <input
                          id="planner-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder={t.planner.form.namePlaceholder}
                          className="w-full px-3.5 py-2.5 border border-[#E5E2DA] bg-[#FAF8F3] text-sm text-[#0A0A0A] focus:border-[#B8963E] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="planner-phone"
                          className={`block mb-1.5 text-[#0A0A0A] ${
                            lang === 'ur'
                              ? 'font-urdu text-sm'
                              : 'font-sans-body text-xs tracking-[0.1em] uppercase font-medium'
                          }`}
                        >
                          {t.planner.form.phoneLabel} *
                        </label>
                        <input
                          id="planner-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder={t.planner.form.phonePlaceholder}
                          className="w-full px-3.5 py-2.5 border border-[#E5E2DA] bg-[#FAF8F3] text-sm text-[#0A0A0A] focus:border-[#B8963E] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="planner-location"
                        className={`block mb-1.5 text-[#0A0A0A] ${
                          lang === 'ur'
                            ? 'font-urdu text-sm'
                            : 'font-sans-body text-xs tracking-[0.1em] uppercase font-medium'
                        }`}
                      >
                        {t.planner.form.locationLabel}
                      </label>
                      <input
                        id="planner-location"
                        type="text"
                        value={cityOrVenue}
                        onChange={(e) => setCityOrVenue(e.target.value)}
                        placeholder={t.planner.form.locationPlaceholder}
                        className="w-full px-3.5 py-2.5 border border-[#E5E2DA] bg-[#FAF8F3] text-sm text-[#0A0A0A] focus:border-[#B8963E] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="planner-notes"
                        className={`block mb-1.5 text-[#0A0A0A] ${
                          lang === 'ur'
                            ? 'font-urdu text-sm'
                            : 'font-sans-body text-xs tracking-[0.1em] uppercase font-medium'
                        }`}
                      >
                        {t.planner.form.notesLabel}
                      </label>
                      <textarea
                        id="planner-notes"
                        rows={3}
                        value={requirements}
                        onChange={(e) => setRequirements(e.target.value)}
                        placeholder={t.planner.form.notesPlaceholder}
                        className="w-full px-3.5 py-2.5 border border-[#E5E2DA] bg-[#FAF8F3] text-sm text-[#0A0A0A] focus:border-[#B8963E] focus:outline-none resize-none"
                      />
                    </div>
                  </div>

                  {/* Live Structured Summary Card */}
                  <div className="lg:col-span-5 bg-[#FAF8F3] border border-[#E5E2DA] p-5 sm:p-6 flex flex-col justify-between">
                    <div>
                      <h4
                        className={`text-[#0A0A0A] pb-3 border-b border-[#E5E2DA] ${
                          lang === 'ur'
                            ? 'font-urdu text-base font-semibold'
                            : 'font-editorial text-lg font-medium'
                        }`}
                      >
                        {t.planner.form.summaryTitle}
                      </h4>
                      <dl className="mt-4 space-y-2.5 text-sm">
                        <div className="flex justify-between gap-3">
                          <dt className="text-[#6B6B6B]">{t.planner.steps[0]}</dt>
                          <dd className="text-[#0A0A0A] font-medium">{eventType}</dd>
                        </div>
                        <div className="flex justify-between gap-3">
                          <dt className="text-[#6B6B6B]">{t.planner.steps[1]}</dt>
                          <dd className="text-[#0A0A0A] font-medium tabular-nums">
                            {eventDate || '—'}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-3">
                          <dt className="text-[#6B6B6B]">{t.planner.steps[2]}</dt>
                          <dd className="text-[#0A0A0A] font-medium tabular-nums">{guestCount}</dd>
                        </div>
                        <div className="flex justify-between gap-3">
                          <dt className="text-[#6B6B6B]">{t.planner.steps[3]}</dt>
                          <dd className="text-[#0A0A0A] font-medium">{eventStyle}</dd>
                        </div>
                      </dl>

                      <p
                        className={`mt-4 pt-3 border-t border-[#E5E2DA] text-[#6B6B6B] ${
                          lang === 'ur' ? 'font-urdu text-xs' : 'font-sans-body text-xs'
                        }`}
                      >
                        {t.planner.form.noPricingNote}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-col gap-3">
                      <WhatsAppButton
                        context="planner"
                        customMessage={buildPlannerWhatsAppMessage()}
                        source="event_planner_submit"
                        variant="primary"
                        size="md"
                        className="w-full"
                        onBeforeOpen={() => validateCurrentStep()}
                      />

                      {eventDate && (
                        <button
                          type="button"
                          onClick={() =>
                            generateICSFile(eventType, eventDate, cityOrVenue, eventStyle)
                          }
                          className={`w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FAF8F3] transition-colors cursor-pointer ${
                            lang === 'ur'
                              ? 'font-urdu text-xs'
                              : 'font-sans-body text-xs tracking-[0.14em] uppercase font-medium'
                          }`}
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>{t.cta.saveDate}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {errorMsg && (
            <p role="alert" className="mt-4 text-sm text-[#8C2F2F] font-medium">
              {errorMsg}
            </p>
          )}

          {/* Step Controls */}
          <div className="mt-8 pt-6 border-t border-[#E5E2DA] flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handlePrev}
              disabled={step === 0}
              className={`inline-flex items-center gap-2 px-5 py-2.5 border border-[#E5E2DA] text-[#0A0A0A] transition-colors ${
                step === 0
                  ? 'opacity-40 cursor-not-allowed'
                  : 'hover:border-[#0A0A0A] cursor-pointer'
              } ${
                lang === 'ur'
                  ? 'font-urdu text-xs'
                  : 'font-sans-body text-xs tracking-[0.14em] uppercase font-medium'
              }`}
            >
              <PrevIcon className="w-4 h-4" />
              <span>{t.cta.previous}</span>
            </button>

            {step < 4 && (
              <button
                type="button"
                onClick={handleNext}
                className={`inline-flex items-center gap-2 px-6 py-2.5 bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#B8963E] hover:text-[#FFFFFF] transition-colors cursor-pointer ${
                  lang === 'ur'
                    ? 'font-urdu text-xs'
                    : 'font-sans-body text-xs tracking-[0.14em] uppercase font-medium'
                }`}
              >
                <span>{t.cta.next}</span>
                <NextIcon className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
