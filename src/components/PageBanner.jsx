import { ChevronRight } from 'lucide-react';
import { getWhatsAppBookingUrl } from '../utils/whatsapp';

export default function PageBanner({
  pageLabel,
  title,
  accentWord,
  description,
  onNavigate,
  serviceContext,
}) {
  const whatsappHref = getWhatsAppBookingUrl(serviceContext || pageLabel);

  return (
    <section className="bg-[#05060D] border-b border-[#292A33]/70 pt-10 pb-12 sm:pt-14 sm:pb-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 animate-hero-up">
        {/* Clean unboxed Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#A7A7B0] mb-4">
          <a
            href="/"
            onClick={(e) => {
              if (typeof onNavigate === 'function') {
                e.preventDefault();
                onNavigate('/');
              }
            }}
            className="hover:text-white transition-colors"
          >
            Home
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-[#A7A7B0]/60" aria-hidden="true" />
          <span className="text-[#F28B19] font-medium">{pageLabel}</span>
        </nav>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.08]">
              {title}{' '}
              {accentWord && <span className="text-[#F28B19]">{accentWord}</span>}
            </h1>
            {description && (
              <p className="text-sm sm:text-base text-[#A7A7B0] leading-relaxed">
                {description}
              </p>
            )}
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-white text-[#05060D] hover:bg-[#F28B19] transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[42px] self-start md:self-auto"
          >
            Book Now
          </a>
        </div>
      </div>
    </section>
  );
}
