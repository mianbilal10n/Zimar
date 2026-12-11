import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { BUSINESS_CONFIG } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';

interface WhatsAppQRCodeProps {
  size?: number;
  className?: string;
}

export const WhatsAppQRCode: React.FC<WhatsAppQRCodeProps> = ({ size = 160, className = '' }) => {
  const { t, lang } = useLanguage();
  const [svgMarkup, setSvgMarkup] = useState<string>('');

  useEffect(() => {
    let active = true;
    QRCode.toString(BUSINESS_CONFIG.whatsappUrl, {
      type: 'svg',
      width: size,
      margin: 2,
      color: {
        dark: '#0A0A0A',
        light: '#FFFFFF',
      },
      errorCorrectionLevel: 'M',
    })
      .then((svg) => {
        if (active) {
          setSvgMarkup(svg);
        }
      })
      .catch(() => {
        // Fallback handled in markup
      });

    return () => {
      active = false;
    };
  }, [size]);

  return (
    <div
      className={`inline-flex flex-col items-center bg-[#FFFFFF] border border-[#E5E2DA] p-5 ${className}`}
    >
      <div
        className="w-40 h-40 flex items-center justify-center bg-[#FFFFFF] border border-[#E5E2DA]/70"
        aria-label={`QR Code for ${BUSINESS_CONFIG.whatsappUrl}`}
      >
        {svgMarkup ? (
          <div
            className="w-full h-full [&>svg]:w-full [&>svg]:h-full"
            dangerouslySetInnerHTML={{ __html: svgMarkup }}
          />
        ) : (
          <div className="text-xs text-[#6B6B6B] text-center px-3">WhatsApp QR</div>
        )}
      </div>
      <p
        className={`mt-3 text-center text-xs text-[#6B6B6B] max-w-[180px] ${
          lang === 'ur' ? 'font-urdu leading-relaxed' : 'font-sans-body'
        }`}
      >
        {t.contact.qrCaption}
      </p>
      <span className="mt-1 text-[11px] tracking-[0.14em] text-[#B8963E] font-medium" dir="ltr">
        {BUSINESS_CONFIG.internationalPhone}
      </span>
    </div>
  );
};
