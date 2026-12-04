import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import RevealSection from './RevealSection';

export default function FAQ() {
  const faq = siteConfig?.faq || {};
  const items = Array.isArray(faq.items) ? faq.items : [];
  const [openIndex, setOpenIndex] = useState(0);

  if (items.length === 0) {
    return null;
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-[#05060D] py-16 sm:py-20 lg:py-24"
    >
      <RevealSection className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-3">
          <h2
            id="faq-heading"
            className="font-display font-bold text-3xl sm:text-4xl text-white"
          >
            {faq.heading || 'Frequently Asked Questions'}
          </h2>
          {faq.subheading && (
            <p className="text-sm sm:text-base text-[#A7A7B0] leading-relaxed">
              {faq.subheading}
            </p>
          )}
        </div>

        <div className="rounded-2xl border border-[#292A33] bg-[#101116] divide-y divide-[#292A33]">
          {items.map((entry, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-answer-${idx}`;
            return (
              <div key={entry.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#15161D]/70 transition-colors min-h-[56px]"
                >
                  <span className="font-display text-base sm:text-lg font-semibold text-white">
                    {entry.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#F28B19] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    className="px-6 pb-5 text-sm sm:text-base text-[#A7A7B0] leading-relaxed animate-fade-in"
                  >
                    {entry.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </RevealSection>
    </section>
  );
}
