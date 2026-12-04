import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import Services from '../components/Services';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import SafeImage from '../components/SafeImage';
import RevealSection from '../components/RevealSection';
import { siteConfig } from '../data/siteConfig';
import { getWhatsAppBookingUrl } from '../utils/whatsapp';

export default function ServicesPage({ onNavigate }) {
  const section = siteConfig?.servicesSection || {};
  const items = Array.isArray(section.items) ? section.items : [];

  return (
    <main id="main-content">
      <PageBanner
        pageLabel="Services"
        title="Signature"
        accentWord="Services"
        description={section.subheading}
        onNavigate={onNavigate}
        serviceContext="Salon Services"
      />

      {/* Interactive Showcase */}
      <Services />

      {/* Full Detailed Service Menu Breakdown */}
      <section aria-labelledby="service-menu-heading" className="bg-[#101116] py-16 sm:py-20">
        <RevealSection className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 sm:mb-12 max-w-xl">
            <h2
              id="service-menu-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-white"
            >
              Explore Every Studio Treatment
            </h2>
            <p className="text-sm text-[#A7A7B0] mt-2">
              Tap Book Now on any treatment category to message our studio desk directly on WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((service) => (
              <article
                key={service.id}
                className="rounded-2xl border border-[#292A33] bg-[#15161D] overflow-hidden flex flex-col justify-between hover:border-[#F28B19]/60 transition-colors"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#05060D]">
                    <SafeImage
                      src={service.image?.src}
                      alt={service.image?.alt || service.title}
                      width={service.image?.width || 680}
                      height={service.image?.height || 425}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <p className="text-xs font-medium text-[#F28B19]">{service.category}</p>
                    <h3 className="font-display text-xl font-bold text-white">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#A7A7B0] leading-relaxed">
                      {service.description}
                    </p>
                    {Array.isArray(service.highlights) && service.highlights.length > 0 && (
                      <ul className="pt-2 space-y-2">
                        {service.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-center gap-2 text-xs text-[#D1D1DA]"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#F28B19] shrink-0" aria-hidden="true" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <a
                    href={getWhatsAppBookingUrl(service.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-semibold bg-white text-[#05060D] hover:bg-[#F28B19] transition-colors min-h-[40px]"
                  >
                    <span>{section.ctaLabel || 'Book Now'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </RevealSection>
      </section>

      <FAQ />
      <Contact />
    </main>
  );
}
