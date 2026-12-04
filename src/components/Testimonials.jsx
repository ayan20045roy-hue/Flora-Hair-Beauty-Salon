import { useState } from 'react';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import SafeImage from './SafeImage';
import RevealSection from './RevealSection';

function getInitials(name = '') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'F';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function Testimonials() {
  const section = siteConfig?.testimonials || {};
  const items = Array.isArray(section.items) ? section.items : [];
  const [centerIndex, setCenterIndex] = useState(0);

  if (items.length === 0) {
    return null;
  }

  const handlePrev = () => {
    setCenterIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setCenterIndex((prev) => (prev + 1) % items.length);
  };

  const leftIndex = (centerIndex - 1 + items.length) % items.length;
  const rightIndex = (centerIndex + 1) % items.length;

  const desktopSlots = [
    { item: items[leftIndex], idx: leftIndex, isCenter: false, visibility: 'hidden lg:flex' },
    { item: items[centerIndex], idx: centerIndex, isCenter: true, visibility: 'flex' },
    { item: items[rightIndex], idx: rightIndex, isCenter: false, visibility: 'hidden md:flex' },
  ];

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="bg-[#05060D] py-16 sm:py-20 lg:py-24"
    >
      <RevealSection className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="space-y-2 max-w-lg">
            {section.ratingSummary && (
              <p className="text-xs sm:text-sm font-medium text-[#F28B19] tabular-nums">
                {section.ratingSummary}
              </p>
            )}
            <h2
              id="testimonials-heading"
              className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] text-white leading-[1.12]"
            >
              {section.heading || 'Hear from the Flora Family'}
            </h2>
            {section.disclaimer && (
              <p className="text-[11px] text-[#A7A7B0]">{section.disclaimer}</p>
            )}
          </div>

          {items.length > 1 && (
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-xs text-[#A7A7B0] tabular-nums mr-1">
                {centerIndex + 1} / {items.length}
              </span>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-full border border-[#292A33] bg-[#101116] text-white flex items-center justify-center hover:border-[#F28B19] hover:text-[#F28B19] transition-colors duration-200"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-full bg-white text-[#05060D] flex items-center justify-center hover:bg-[#F28B19] transition-colors duration-200"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* 3-Card Spotlight Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {desktopSlots.map(({ item, idx, isCenter, visibility }, slotPos) => (
            <article
              key={`${item.id}-${slotPos}`}
              onClick={() => !isCenter && setCenterIndex(idx)}
              className={`${visibility} rounded-2xl border p-6 sm:p-7 flex-col justify-between gap-6 transition-all duration-200 ${
                isCenter
                  ? 'bg-[#15161D] border-[#292A33] opacity-100'
                  : 'bg-[#101116]/70 border-[#292A33]/60 opacity-55 hover:opacity-85 cursor-pointer'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-1 text-[#F28B19]"
                    aria-label={`Rated ${item.rating} out of 5`}
                  >
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-3.5 h-3.5 fill-[#F28B19] text-[#F28B19]"
                        aria-hidden="true"
                      />
                    ))}
                    <span className="ml-1.5 text-xs font-semibold text-white tabular-nums">
                      ({item.rating.toFixed(1)})
                    </span>
                  </div>
                  <span className="text-[11px] text-[#A7A7B0]">{item.date}</span>
                </div>

                <blockquote className="text-xs sm:text-sm text-[#D1D1DA] leading-relaxed">
                  “{item.quote}”
                </blockquote>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-[#292A33]/70">
                <div className="w-9 h-9 rounded-full overflow-hidden border border-[#292A33] shrink-0 bg-[#101116] flex items-center justify-center">
                  {item.avatar ? (
                    <SafeImage
                      src={item.avatar}
                      alt={`${item.name} portrait`}
                      width={36}
                      height={36}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="font-display text-xs font-bold text-[#F28B19]">
                      {getInitials(item.name)}
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{item.name}</p>
                  <p className="text-xs text-[#A7A7B0] truncate">{item.service}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </RevealSection>
    </section>
  );
}
