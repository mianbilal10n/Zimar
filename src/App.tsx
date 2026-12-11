import { useState } from 'react';
import { PortfolioCategory, ServiceItem } from './config/BusinessConfig';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { EventStyles } from './components/EventStyles';
import { EventPlanner } from './components/EventPlanner';
import { PortfolioGallery } from './components/PortfolioGallery';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { WhyChooseUs } from './components/WhyChooseUs';
import { HowItWorks } from './components/HowItWorks';
import { PackagesSection } from './components/PackagesSection';
import { Testimonials } from './components/Testimonials';
import { FAQSection } from './components/FAQSection';
import { InstagramSection } from './components/InstagramSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/WhatsAppButton';

function mapServiceToPortfolioCategory(serviceId: string): PortfolioCategory {
  if (serviceId.includes('mehndi')) return 'Mehndi';
  if (serviceId.includes('mayun')) return 'Mayun';
  if (serviceId.includes('nikkah')) return 'Nikkah';
  if (serviceId.includes('barat')) return 'Barat';
  if (serviceId.includes('walima')) return 'Walima';
  if (serviceId.includes('engagement')) return 'Engagement';
  if (serviceId.includes('birthday')) return 'Birthdays';
  if (serviceId.includes('floral')) return 'Floral Decoration';
  if (serviceId.includes('corporate')) return 'Corporate Events';
  if (serviceId.includes('wedding')) return 'Weddings';
  return 'Other Celebrations';
}

function ZimarWebsiteContent() {
  const { lang } = useLanguage();
  const [portfolioCategory, setPortfolioCategory] = useState<PortfolioCategory>('All');
  const [plannerStyle, setPlannerStyle] = useState<string | undefined>(undefined);

  const handleExploreService = (service: ServiceItem) => {
    const category = mapServiceToPortfolioCategory(service.id);
    setPortfolioCategory(category);
    const portfolioEl = document.getElementById('portfolio');
    if (portfolioEl) {
      portfolioEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectStyleForPlanner = (styleTitle: string) => {
    setPlannerStyle(styleTitle);
    const plannerEl = document.getElementById('plan-event');
    if (plannerEl) {
      plannerEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      dir={lang === 'ur' ? 'rtl' : 'ltr'}
      className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#0A0A0A]"
    >
      {/* Section 01 — Sticky Navigation */}
      <Navbar />

      <main className="flex-1">
        {/* Section 02 — Cinematic Centered Hero */}
        <HeroSection />

        {/* Section 03 — Occasion Marquee */}
        <MarqueeSection />

        {/* Section 04 — About Zimar */}
        <AboutSection />

        {/* Section 05 — Event Services */}
        <ServicesSection onExploreService={handleExploreService} />

        {/* Section 06 — Signature Event Styles */}
        <EventStyles onSelectStyleForPlanner={handleSelectStyleForPlanner} />

        {/* Section 07 — Plan Your Event (5-Step Interactive Planner) */}
        <EventPlanner
          preselectedStyle={plannerStyle}
        />

        {/* Section 08 — Event Portfolio */}
        <PortfolioGallery
          activeCategory={portfolioCategory}
          onCategoryChange={setPortfolioCategory}
        />

        {/* Section 09 — Before and After Transformation */}
        <BeforeAfterSlider />

        {/* Section 10 — Why Choose Zimar */}
        <WhyChooseUs />

        {/* Section 11 — How It Works */}
        <HowItWorks />

        {/* Section 12 — Event Packages (Hidden until owner confirms) */}
        <PackagesSection />

        {/* Section 13 — Client Testimonials (Hidden until genuine reviews are supplied) */}
        <Testimonials />

        {/* Section 14 — FAQ */}
        <FAQSection />

        {/* Section 15 — Instagram Showcase (Hidden until Instagram account is configured) */}
        <InstagramSection />

        {/* Section 16 — Contact and Location */}
        <ContactSection />
      </main>

      {/* Premium Footer */}
      <Footer />

      {/* Floating WhatsApp Button + 3-second Dismissible Greeting */}
      <FloatingWhatsAppButton />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <ZimarWebsiteContent />
    </LanguageProvider>
  );
}
