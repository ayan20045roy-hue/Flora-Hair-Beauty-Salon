import { CheckCircle2, Scissors } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { getWhatsAppBookingUrl } from '../utils/whatsapp';
import RevealSection from './RevealSection';

export default function Pricing() {
  const pricing = siteConfig?.pricing || {};
  const plans = Array.isArray(pricing.plans) ? pricing.plans : [];

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="bg-[#05060D] py-16 sm:py-20 lg:py-24"
    >
      <RevealSection className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Heading */}
        <div className="text-center max-w-xl mx-auto mb-10 sm:mb-12 space-y-2.5">
          <h2
            id="pricing-heading"
            className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] text-white"
          >
            {pricing.heading || 'Luxury Made Affordable'}
          </h2>
          {pricing.subheading && (
            <p className="text-xs sm:text-sm text-[#A7A7B0] leading-relaxed">
              {pricing.subheading}
            </p>
          )}
        </div>

        {/* 2x2 Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {plans.map((plan, idx) => {
            const items = Array.isArray(plan.items) ? plan.items : [];
            const isPrimaryFeatured = idx === 0;
            const whatsappHref = getWhatsAppBookingUrl(
              plan.title,
              `${plan.packageLabel || 'Package'} (${plan.packagePrice})`
            );

            return (
              <div
                key={plan.id || plan.title}
                className="rounded-2xl border border-[#292A33] bg-[#101116] p-6 sm:p-7 flex flex-col justify-between gap-6 hover:border-[#F28B19]/60 transition-colors duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 pb-5">
                    <div className="flex items-center gap-2.5">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                        {plan.title}
                      </h3>
                      <span
                        aria-hidden="true"
                        className="w-7 h-7 rounded-full bg-[#F28B19]/15 border border-[#F28B19]/40 text-[#F28B19] flex items-center justify-center shrink-0"
                      >
                        <Scissors className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>

                  {/* Individual Line Items */}
                  <ul className="space-y-3">
                    {items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-center justify-between gap-4 text-xs sm:text-sm"
                      >
                        <span className="flex items-center gap-2.5 text-[#D1D1DA]">
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-[#A7A7B0] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item.name}</span>
                        </span>
                        <span className="text-[#D1D1DA] font-medium tabular-nums shrink-0">
                          {item.price}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Package Total + WhatsApp Action */}
                <div className="pt-3 flex items-center justify-between gap-4">
                  <div>
                    <span className="font-display text-2xl font-bold text-[#F28B19] tabular-nums">
                      {plan.packagePrice}
                    </span>
                    {plan.packagePeriod && (
                      <span className="text-xs text-[#A7A7B0] ml-1">
                        /{plan.packagePeriod}
                      </span>
                    )}
                  </div>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center px-5 py-2 rounded-full text-xs font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[38px] ${
                      isPrimaryFeatured
                        ? 'bg-white text-[#05060D] hover:bg-[#F28B19]'
                        : 'border border-[#292A33] bg-[#05060D] text-white hover:bg-white hover:text-[#05060D]'
                    }`}
                  >
                    {pricing.ctaLabel || 'Get Started'}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </RevealSection>
    </section>
  );
}
