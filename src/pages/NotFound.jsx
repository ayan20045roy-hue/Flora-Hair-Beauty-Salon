import { ArrowLeft } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export default function NotFound({ onReturnHome }) {
  const brandName = siteConfig?.brand?.name || 'Veloura';

  return (
    <main className="min-h-[70vh] flex items-center justify-center px-4 py-20 bg-[#05060D]">
      <div className="max-w-md w-full rounded-2xl border border-[#292A33] bg-[#15161D] p-8 text-center space-y-5">
        <p className="font-display text-5xl font-bold text-[#F28B19] tabular-nums">404</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
          Page Not Found
        </h1>
        <p className="text-sm text-[#A7A7B0] leading-relaxed">
          The page you requested could not be found on {brandName}. Return to the homepage to explore our salon services and pricing.
        </p>
        <div className="pt-2">
          <a
            href="/"
            onClick={(e) => {
              if (typeof onReturnHome === 'function') {
                e.preventDefault();
                onReturnHome();
              }
            }}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-white text-[#05060D] hover:bg-[#F28B19] transition-colors min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </a>
        </div>
      </div>
    </main>
  );
}
