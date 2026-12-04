import { Award, Scissors, Sparkles } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import RevealSection from './RevealSection';

const ICON_MAP = {
  scissors: Scissors,
  award: Award,
  sparkles: Sparkles,
};

export default function WhyChooseUs() {
  const section = siteConfig?.whyChooseUs || {};
  const features = Array.isArray(section.features) ? section.features : [];

  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-heading"
      className="bg-[#05060D] py-14 sm:py-20"
    >
      <RevealSection className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-md mx-auto mb-10 sm:mb-12">
          <h2
            id="why-heading"
            className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.12] text-white"
          >
            {section.heading || 'Because You Deserve the Best'}
          </h2>
        </div>

        {/* Clean Crisp White-Bordered Rectangular Frame matching Reference */}
        <div className="border border-white/75 bg-[#05060D] px-6 py-10 sm:px-10 sm:py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {features.map((item) => {
              const IconComponent = ICON_MAP[item.icon] || Sparkles;
              return (
                <div
                  key={item.id || item.title}
                  className="text-center flex flex-col items-center gap-3.5"
                >
                  <div className="w-11 h-11 rounded-full bg-[#F28B19] text-[#05060D] flex items-center justify-center shrink-0 mb-1">
                    <IconComponent className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A7A7B0] leading-relaxed max-w-[26ch]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </RevealSection>
    </section>
  );
}
