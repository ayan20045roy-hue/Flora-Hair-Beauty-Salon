import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import CountUpStat from './CountUpStat';
import RevealSection from './RevealSection';

export default function About({ defaultExpanded = false }) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const about = siteConfig?.about || {};
  const stats = Array.isArray(about.stats) ? about.stats : [];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#101116] py-16 sm:py-20 lg:py-24"
    >
      <RevealSection className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two-column editorial header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12 sm:mb-16">
          <div className="lg:col-span-6">
            <h2
              id="about-heading"
              className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.12] text-white max-w-md"
            >
              {about.heading || 'More Than a Salon, An Experience'}
            </h2>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm sm:text-base text-[#A7A7B0] leading-relaxed">
              {about.intro}
            </p>

            {expanded && about.expandedStory && (
              <p className="text-sm sm:text-base text-[#E2E2E8] leading-relaxed animate-fade-in">
                {about.expandedStory}
              </p>
            )}

            {about.expandedStory && (
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-white text-[#05060D] hover:bg-[#F28B19] transition-colors duration-200 whitespace-nowrap min-h-[40px]"
              >
                <span>{expanded ? about.ctaCloseLabel || 'Show Less' : about.ctaLabel || 'Read More'}</span>
                {expanded ? (
                  <ChevronUp className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        </div>

        {/* Clean 4-column Animated Count-Up Statistics Strip */}
        {stats.length > 0 && (
          <div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, idx) => (
                <div key={`${stat.label}-${idx}`} className="space-y-2">
                  <p className="font-display text-3xl sm:text-4xl font-bold text-[#F28B19]">
                    <CountUpStat value={stat.value} duration={1350 + idx * 180} />
                  </p>
                  <p className="text-sm font-semibold text-white">{stat.label}</p>
                  <p className="text-xs text-[#A7A7B0] leading-relaxed">
                    {stat.description}
                  </p>
                </div>
              ))}
            </div>

            {about.statsDisclaimer && (
              <p className="mt-7 text-[11px] text-[#A7A7B0]/70">
                {about.statsDisclaimer}
              </p>
            )}
          </div>
        )}
      </RevealSection>
    </section>
  );
}
