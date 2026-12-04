import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { getWhatsAppBookingUrl } from '../utils/whatsapp';
import SafeImage from './SafeImage';
import RevealSection from './RevealSection';

export default function Services() {
  const section = siteConfig?.servicesSection || {};
  const items = Array.isArray(section.items) ? section.items : [];
  const [activeIndex, setActiveIndex] = useState(0);

  if (items.length === 0) return null;

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#05060D] py-16 sm:py-20 lg:py-24"
    >
      <RevealSection className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Section Heading */}
        <div className="text-center max-w-xl mx-auto mb-10 sm:mb-12 space-y-3">
          <h2
            id="services-heading"
            className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] text-white"
          >
            {section.heading || 'Our Signature Services'}
          </h2>
          {section.subheading && (
            <p className="text-sm text-[#A7A7B0] leading-relaxed">
              {section.subheading}
            </p>
          )}
        </div>

        {/* Desktop Interactive Horizontal Expandable Showcase */}
        <div className="hidden lg:flex items-stretch gap-4 h-[420px]">
          {items.map((service, idx) => {
            const isActive = idx === activeIndex;
            const whatsappHref = getWhatsAppBookingUrl(service.title);
            return (
              <article
                key={service.id}
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`group relative rounded-2xl overflow-hidden border cursor-pointer transition-all duration-300 flex flex-col justify-end ${
                  isActive
                    ? 'flex-[2.4] border-[#F28B19]/60'
                    : 'flex-[1] border-[#292A33] hover:border-[#292A33]/80'
                }`}
              >
                <div className="absolute inset-0">
                  <SafeImage
                    src={service.image?.src}
                    alt={service.image?.alt || service.title}
                    width={service.image?.width || 680}
                    height={service.image?.height || 1020}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 transition-opacity duration-300 ${
                      isActive
                        ? 'bg-gradient-to-t from-[#05060D] via-[#05060D]/60 to-[#05060D]/10'
                        : 'bg-gradient-to-t from-[#05060D]/95 via-[#05060D]/35 to-transparent'
                    }`}
                  />
                </div>

                <div className="relative z-10 p-5 flex flex-col gap-2.5">
                  <h3 className="font-display text-lg font-bold text-white leading-snug">
                    {service.title}
                  </h3>

                  {isActive && (
                    <div className="space-y-4 animate-fade-in">
                      <p className="text-xs sm:text-sm text-[#D1D1DA] leading-relaxed max-w-sm">
                        {service.description}
                      </p>
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center justify-center px-5 py-2 rounded-full text-xs font-semibold bg-white text-[#05060D] hover:bg-[#F28B19] transition-colors duration-200 whitespace-nowrap min-h-[38px]"
                      >
                        {section.ctaLabel || 'Book Now'}
                      </a>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Tablet & Mobile Responsive Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:hidden">
          {items.map((service) => {
            const whatsappHref = getWhatsAppBookingUrl(service.title);
            return (
              <article
                key={service.id}
                className="relative rounded-2xl overflow-hidden border border-[#292A33] bg-[#15161D] flex flex-col justify-end min-h-[340px]"
              >
                <div className="absolute inset-0">
                  <SafeImage
                    src={service.image?.src}
                    alt={service.image?.alt || service.title}
                    width={service.image?.width || 680}
                    height={service.image?.height || 1020}
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#05060D] via-[#05060D]/65 to-[#05060D]/15"
                  />
                </div>

                <div className="relative z-10 p-5 space-y-3">
                  <h3 className="font-display text-xl font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#D1D1DA] leading-relaxed">
                    {service.description}
                  </p>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs font-semibold bg-white text-[#05060D] hover:bg-[#F28B19] transition-colors duration-200 min-h-[40px]"
                  >
                    {section.ctaLabel || 'Book Now'}
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Desktop Quick Indicator Controls */}
        <div className="hidden lg:flex items-center justify-center gap-3 mt-6">
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev - 1 + items.length) % items.length)}
            aria-label="Previous service"
            className="w-9 h-9 rounded-full border border-[#292A33] bg-[#101116] text-[#A7A7B0] hover:text-white hover:border-[#F28B19] flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <span className="text-xs text-[#A7A7B0] tabular-nums">
            {activeIndex + 1} / {items.length}
          </span>
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev + 1) % items.length)}
            aria-label="Next service"
            className="w-9 h-9 rounded-full border border-[#292A33] bg-[#101116] text-[#A7A7B0] hover:text-white hover:border-[#F28B19] flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </RevealSection>
    </section>
  );
}
