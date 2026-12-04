import { Award, Scissors, Sparkles } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import RevealSection from './RevealSection';

const ICON_MAP = {
  scissors: Scissors,
  award: Award,
  sparkles: Sparkles,
};

// Open-top architectural bracket path matching reference screenshot
const OPEN_FRAME_PATH = 'M 285,1 L 1,1 L 1,319 L 999,319 L 999,1 L 715,1';

export default function WhyChooseUs() {
  const section = siteConfig?.whyChooseUs || {};
  const features = Array.isArray(section.features) ? section.features : [];

  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-heading"
      className="bg-[#05060D] py-16 sm:py-20 lg:py-24"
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

        {/* Open-Top White Architectural Frame with Smooth Running Border Beam */}
        <div className="relative px-6 py-12 sm:px-10 sm:py-14">
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 320"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
          >
            {/* Crisp static open-top white outline */}
            <path
              d={OPEN_FRAME_PATH}
              fill="none"
              stroke="rgba(255, 255, 255, 0.78)"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
            {/* Soft saffron-orange glow runner */}
            <path
              d={OPEN_FRAME_PATH}
              fill="none"
              stroke="#F28B19"
              strokeWidth="4"
              strokeOpacity="0.45"
              pathLength="100"
              strokeDasharray="22 140"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className="animate-border-runner"
            />
            {/* Bright crisp animated running beam */}
            <path
              d={OPEN_FRAME_PATH}
              fill="none"
              stroke="#F28B19"
              strokeWidth="2.2"
              pathLength="100"
              strokeDasharray="18 144"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className="animate-border-runner"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {features.map((item) => {
              const IconComponent = ICON_MAP[item.icon] || Sparkles;
              return (
                <div
                  key={item.id || item.title}
                  className="text-center flex flex-col items-center gap-3.5"
                >
                  <div className="w-12 h-12 rounded-full bg-[#F28B19] text-white flex items-center justify-center shrink-0 mb-1">
                    <IconComponent className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl sm:text-[1.35rem] font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#D1D1DA] leading-relaxed max-w-[28ch]">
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
