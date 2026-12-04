import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import SafeImage from './SafeImage';
import RevealSection from './RevealSection';

export default function Gallery({ defaultExpanded = false }) {
  const gallery = siteConfig?.gallery || {};
  const allItems = Array.isArray(gallery.items) ? gallery.items : [];
  const categories = Array.isArray(gallery.categories) ? gallery.categories : ['All'];

  const [activeCategory, setActiveCategory] = useState(categories[0] || 'All');
  const [showFullGrid, setShowFullGrid] = useState(defaultExpanded);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Duplicate items once for seamless -50% infinite marquee loop
  const marqueeItems = allItems.length > 0 ? [...allItems, ...allItems] : [];

  const filteredItems =
    activeCategory === 'All'
      ? allItems
      : allItems.filter((item) => item.category === activeCategory);

  const lightboxCollection = showFullGrid ? filteredItems : allItems;

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % lightboxCollection.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + lightboxCollection.length) % lightboxCollection.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, lightboxCollection.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? lightboxCollection[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-[#05060D] py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      {/* Curved Concave Infinite-Scrolling Panoramic Gallery Strip */}
      {marqueeItems.length > 0 && (
        <div
          aria-label="Continuous studio work showcase"
          className="gallery-marquee-wrapper relative w-full max-w-[1600px] mx-auto overflow-hidden"
        >
          {/* Top Concave Curve Mask matching #05060D background */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 56"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-0 inset-x-0 z-20 w-full h-7 sm:h-11 lg:h-14 fill-[#05060D]"
          >
            <path d="M0,0 L1440,0 L1440,4 Q720,56 0,4 Z" />
          </svg>

          {/* Seamless Infinite Sliding Track */}
          <div className="flex w-max animate-gallery-marquee py-1">
            {marqueeItems.map((item, idx) => {
              const originalIndex = idx % allItems.length;
              return (
                <button
                  key={`${item.id}-${idx}`}
                  type="button"
                  onClick={() => setLightboxIndex(originalIndex)}
                  aria-label={`Inspect gallery photo: ${item.title}`}
                  className="group relative shrink-0 w-[210px] sm:w-[260px] lg:w-[300px] h-[230px] sm:h-[275px] lg:h-[310px] mr-3.5 sm:mr-5 overflow-hidden bg-[#15161D] focus-visible:outline-none"
                >
                  <SafeImage
                    src={item.src}
                    alt={item.alt || item.title}
                    width={item.width || 600}
                    height={item.height || 620}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-[1.05] transition-transform duration-300"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#05060D]/10 group-hover:bg-transparent transition-colors"
                  />
                </button>
              );
            })}
          </div>

          {/* Bottom Concave Curve Mask matching #05060D background */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 56"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-0 inset-x-0 z-20 w-full h-7 sm:h-11 lg:h-14 fill-[#05060D]"
          >
            <path d="M0,56 L1440,56 L1440,52 Q720,0 0,52 Z" />
          </svg>

          {/* Subtle Left/Right Edge Fade Vignettes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-20 bg-gradient-to-r from-[#05060D] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-20 bg-gradient-to-l from-[#05060D] to-transparent"
          />
        </div>
      )}

      {/* Centered Heading, Subtitle & View All CTA Below Strip */}
      <RevealSection className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-10 text-center">
        <div className="max-w-xl mx-auto space-y-4">
          <h2
            id="gallery-heading"
            className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] text-white"
          >
            {gallery.heading || 'Our Work Speaks for Itself'}
          </h2>

          {gallery.description && (
            <p className="text-xs sm:text-sm text-[#A7A7B0] leading-relaxed">
              {gallery.description}
            </p>
          )}

          <div className="pt-1">
            <button
              type="button"
              onClick={() => {
                setShowFullGrid((prev) => !prev);
                setLightboxIndex(null);
              }}
              aria-expanded={showFullGrid}
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-white text-[#05060D] hover:bg-[#F28B19] transition-colors duration-200 min-h-[42px]"
            >
              {showFullGrid
                ? gallery.showLessLabel || 'Show Less'
                : gallery.viewAllLabel || 'View All'}
            </button>
          </div>
        </div>

        {/* Expanded Filterable Gallery Drawer on View All */}
        {showFullGrid && (
          <div className="mt-12 pt-10 border-t border-[#292A33] animate-fade-in">
            {categories.length > 1 && (
              <div
                role="tablist"
                aria-label="Filter full gallery by category"
                className="flex flex-wrap items-center justify-center gap-2 mb-8"
              >
                {categories.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveCategory(category);
                        setLightboxIndex(null);
                      }}
                      className={`px-4 py-2 rounded-full text-xs font-medium transition-colors duration-200 whitespace-nowrap min-h-[38px] ${
                        isActive
                          ? 'bg-[#F28B19] text-[#05060D] font-semibold'
                          : 'bg-[#15161D] text-[#A7A7B0] border border-[#292A33] hover:text-white'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 text-left">
              {filteredItems.map((item, idx) => (
                <figure
                  key={item.id}
                  className="group rounded-2xl overflow-hidden border border-[#292A33] bg-[#15161D]"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`View larger image: ${item.title}`}
                    className="block w-full aspect-[4/3] overflow-hidden"
                  >
                    <SafeImage
                      src={item.src}
                      alt={item.alt || item.title}
                      width={item.width || 800}
                      height={item.height || 600}
                      loading="lazy"
                      className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </button>
                  <figcaption className="p-4">
                    <p className="text-xs font-medium text-[#F28B19]">{item.category}</p>
                    <h3 className="font-display text-base font-semibold text-white mt-0.5">
                      {item.title}
                    </h3>
                    {item.caption && (
                      <p className="text-xs text-[#A7A7B0] mt-1 leading-relaxed">
                        {item.caption}
                      </p>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </RevealSection>

      {/* Accessible Lightbox */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-[#05060D]/92 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-w-4xl w-full rounded-2xl border border-[#292A33] bg-[#101116] overflow-hidden animate-fade-in"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#292A33]">
              <div>
                <p className="text-xs text-[#F28B19] font-medium">
                  {activeLightboxItem.category}
                </p>
                <h3 className="font-display text-lg font-bold text-white">
                  {activeLightboxItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image preview"
                className="w-10 h-10 rounded-full border border-[#292A33] bg-[#15161D] text-white flex items-center justify-center hover:border-[#F28B19] transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#05060D] flex items-center justify-center p-4 sm:p-6">
              <SafeImage
                src={activeLightboxItem.src}
                alt={activeLightboxItem.alt || activeLightboxItem.title}
                width={activeLightboxItem.width || 1000}
                height={activeLightboxItem.height || 800}
                loading="eager"
                className="max-h-[68vh] w-auto rounded-lg object-contain"
              />

              {lightboxCollection.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (prev) =>
                          (prev - 1 + lightboxCollection.length) % lightboxCollection.length
                      )
                    }
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#15161D]/90 border border-[#292A33] text-white flex items-center justify-center hover:border-[#F28B19] transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) => (prev + 1) % lightboxCollection.length)
                    }
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#15161D]/90 border border-[#292A33] text-white flex items-center justify-center hover:border-[#F28B19] transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {activeLightboxItem.caption && (
              <div className="px-5 py-3.5 border-t border-[#292A33] flex items-center justify-between gap-4">
                <p className="text-sm text-[#A7A7B0]">{activeLightboxItem.caption}</p>
                <span className="text-xs text-[#A7A7B0] tabular-nums shrink-0">
                  {lightboxIndex + 1} / {lightboxCollection.length}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
