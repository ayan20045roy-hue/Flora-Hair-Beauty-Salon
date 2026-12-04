import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { getWhatsAppBookingUrl } from '../utils/whatsapp';
import SafeImage from './SafeImage';

const LUXURY_EASE = [0.16, 1, 0.3, 1];

export default function Hero({ onNavigate }) {
  const hero = siteConfig?.hero || {};
  const avatars = Array.isArray(hero?.socialProof?.avatars) ? hero.socialProof.avatars : [];

  const slides = useMemo(() => {
    const configuredSlides = Array.isArray(hero.showcaseSlides) ? hero.showcaseSlides : [];
    if (configuredSlides.length > 0) {
      return configuredSlides;
    }
    return hero.image?.src
      ? [
          {
            label: siteConfig?.brand?.name || 'Veloura',
            caption: hero.description,
            ...hero.image,
          },
        ]
      : [];
  }, [hero]);

  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (slides.length <= 1 || isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [slides.length, isPaused]);

  const currentSlide = slides[activeSlide] || hero.image || {};
  const whatsappHref = getWhatsAppBookingUrl(currentSlide?.label || '');

  const handleSecondaryClick = (event) => {
    const targetHref = hero.secondaryCta?.href || '/services';
    if (typeof onNavigate === 'function' && targetHref.startsWith('/')) {
      event.preventDefault();
      onNavigate(targetHref);
    }
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative bg-[#05060D] pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Staggered Editorial Copy & Direct WhatsApp CTA */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-7">
            {hero.kicker && (
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: LUXURY_EASE }}
                className="text-xs sm:text-sm font-medium text-[#F28B19] tracking-wide"
              >
                {hero.kicker}
              </motion.p>
            )}

            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: LUXURY_EASE }}
              className="font-display font-bold tracking-tight text-white text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.04]"
            >
              {hero.headlineStart || 'Where Beauty Meets'}{' '}
              <span className="text-[#F28B19]">{hero.headlineAccent || 'Confidence'}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: LUXURY_EASE }}
              className="text-sm sm:text-base text-[#A7A7B0] leading-relaxed max-w-md"
            >
              {hero.description}
            </motion.p>

            {/* Primary WhatsApp CTA + Secondary Services Route */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: LUXURY_EASE }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold bg-white text-[#05060D] hover:bg-[#F28B19] hover:scale-[1.02] transition-all duration-200 whitespace-nowrap min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{hero.primaryCta?.label || 'Book Now'}</span>
              </a>

              {hero.secondaryCta?.label && (
                <a
                  href={hero.secondaryCta.href || '/services'}
                  onClick={handleSecondaryClick}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-medium border border-[#292A33] bg-[#101116] text-white hover:border-[#F28B19] hover:text-[#F28B19] transition-colors duration-200 whitespace-nowrap min-h-[44px]"
                >
                  <span>{hero.secondaryCta.label}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </motion.div>

            {/* Social Proof Strip */}
            {hero.socialProof && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.38, ease: LUXURY_EASE }}
                className="pt-4 border-t border-[#292A33]/80 flex items-center gap-4 max-w-md"
              >
                {avatars.length > 0 && (
                  <div className="flex -space-x-2.5 shrink-0">
                    {avatars.map((avatar, index) => (
                      <div
                        key={`${avatar.src}-${index}`}
                        className="w-9 h-9 rounded-full overflow-hidden border-2 border-[#05060D] bg-[#15161D]"
                      >
                        <SafeImage
                          src={avatar.src}
                          alt={avatar.alt}
                          width={36}
                          height={36}
                          loading="eager"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}
                <p className="text-xs text-[#A7A7B0] leading-snug">
                  {hero.socialProof.caption}
                </p>
              </motion.div>
            )}
          </div>

          {/* Right Column: Interactive Animated Luxury Visual Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.14, ease: LUXURY_EASE }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="lg:col-span-6 relative"
          >
            {/* Subtle Ambient Warm Glow Behind Frame */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-3xl bg-[radial-gradient(circle_at_60%_40%,rgba(242,139,25,0.16),transparent_68%)] pointer-events-none"
            />

            <div className="relative rounded-2xl overflow-hidden border border-[#292A33] bg-[#101116] aspect-[4/4.6] sm:aspect-[16/11] lg:aspect-[4/4.4] max-h-[540px] w-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.src || activeSlide}
                  initial={{ opacity: 0, scale: 1.07 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.75, ease: LUXURY_EASE }}
                  className="absolute inset-0"
                >
                  <SafeImage
                    src={currentSlide.src}
                    alt={currentSlide.alt || 'Veloura salon signature look'}
                    width={currentSlide.width || 767}
                    height={currentSlide.height || 1020}
                    loading="eager"
                    fetchPriority="high"
                    decoding="sync"
                    className="w-full h-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#05060D] via-[#05060D]/25 to-transparent"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Bottom Caption & Look Switcher Controls */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1">
                  {currentSlide.label && (
                    <p className="text-xs font-semibold text-[#F28B19]">
                      {currentSlide.label}
                    </p>
                  )}
                  {currentSlide.caption && (
                    <p className="text-sm font-medium text-white leading-snug max-w-xs">
                      {currentSlide.caption}
                    </p>
                  )}
                </div>

                {slides.length > 1 && (
                  <div
                    role="tablist"
                    aria-label="Featured salon looks"
                    className="flex items-center gap-1.5 bg-[#05060D]/80 backdrop-blur-sm border border-[#292A33] rounded-full p-1 self-start sm:self-auto"
                  >
                    {slides.map((slide, idx) => {
                      const isActive = idx === activeSlide;
                      return (
                        <button
                          key={slide.label || idx}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-label={`Show ${slide.label || `slide ${idx + 1}`}`}
                          onClick={() => setActiveSlide(idx)}
                          className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors whitespace-nowrap ${
                            isActive
                              ? 'bg-[#F28B19] text-[#05060D]'
                              : 'text-[#A7A7B0] hover:text-white'
                          }`}
                        >
                          0{idx + 1}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
