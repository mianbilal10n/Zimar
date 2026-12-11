import React from 'react';
import { BUSINESS_CONFIG } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';

/**
 * PackagesSection remains hidden until the business owner confirms
 * package descriptions and inclusions in BusinessConfig.packagesConfig.
 */
export const PackagesSection: React.FC = () => {
  const { lang } = useLanguage();
  const { confirmed, items } = BUSINESS_CONFIG.packagesConfig;

  if (!confirmed || items.length === 0) {
    return null;
  }

  return (
    <section
      id="packages"
      className="w-full bg-[#F6F4EF] py-20 sm:py-28 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="font-sans-body text-xs tracking-[0.22em] uppercase text-[#B8963E] font-medium">
            {lang === 'ur' ? 'ایونٹ پیکیجز' : 'Curated Collections'}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl text-[#0A0A0A] font-medium">
            {lang === 'ur' ? 'ایونٹ پیکیجز' : 'Event Packages'}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((pkg) => {
            const name = lang === 'ur' ? pkg.nameUrdu : pkg.name;
            const desc = lang === 'ur' ? pkg.descriptionUrdu : pkg.description;
            const inclusions = lang === 'ur' ? pkg.inclusionsUrdu : pkg.inclusions;
            return (
              <article
                key={pkg.id}
                className="bg-[#FFFFFF] border border-[#E5E2DA] p-8 flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-editorial text-2xl text-[#0A0A0A] font-medium">
                    {name}
                  </h3>
                  <p className="mt-3 text-sm text-[#6B6B6B] leading-relaxed">{desc}</p>
                  <ul className="mt-6 space-y-2.5 border-t border-[#E5E2DA] pt-5 text-sm text-[#0A0A0A]">
                    {inclusions.map((inc, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-1.5 w-1.5 h-1.5 rotate-45 bg-[#B8963E] shrink-0" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <WhatsAppButton
                    context="package"
                    detail={name}
                    source={`package_${pkg.id}`}
                    variant="primary"
                    size="md"
                    className="w-full"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
