import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { getWhatsAppBookingUrl } from '../utils/whatsapp';

export default function Navbar({ currentPath = '/', onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const brandName = siteConfig?.brand?.name || 'Veloura';
  const navLinks = Array.isArray(siteConfig?.navigation?.links)
    ? siteConfig.navigation.links
    : [];
  const cta = siteConfig?.navigation?.cta || { label: 'Book Now' };
  const whatsappHref = getWhatsAppBookingUrl();

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (event, href) => {
    setMobileOpen(false);
    if (typeof onNavigate === 'function' && href.startsWith('/')) {
      event.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#05060D]/90 backdrop-blur-md">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 flex items-center gap-2.5 hover:text-[#F28B19] transition-colors duration-200"
          aria-label={`${brandName} Home`}
        >
          {siteConfig?.assets?.logoImage && (
            <img
              src={siteConfig.assets.logoImage}
              alt={siteConfig.assets.logoAlt || brandName}
              width={40}
              height={40}
              className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl object-cover border border-[#292A33] shrink-0"
            />
          )}
          <span>{brandName}</span>
        </a>

        {/* Zone 2: Centered Concise Single-Line Nav Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {navLinks.map((item) => {
            const isActive =
              currentPath === item.href ||
              (item.href === '/' && (currentPath === '' || currentPath === '/index.html'));
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:transition-all after:duration-200 ${
                  isActive
                    ? 'text-white after:w-full after:bg-[#F28B19]'
                    : 'text-[#A7A7B0] hover:text-white after:w-0 after:bg-[#F28B19] hover:after:w-full'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Direct WhatsApp Book Now CTA & Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 rounded-full text-xs font-semibold bg-white text-[#05060D] hover:bg-[#F28B19] transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[38px]"
          >
            {cta.label || 'Book Now'}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#292A33] bg-[#101116] text-white hover:border-[#F28B19] transition-colors duration-200"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-menu"
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#292A33] bg-[#05060D] px-4 py-5 animate-fade-in"
        >
          <ul className="flex flex-col gap-2">
            {navLinks.map((item) => {
              const isActive = currentPath === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center px-3 py-3 rounded-lg text-base font-medium transition-colors min-h-[44px] ${
                      isActive
                        ? 'text-[#F28B19] bg-[#15161D]'
                        : 'text-[#A7A7B0] hover:text-white hover:bg-[#15161D]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
            <li className="pt-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center w-full px-5 py-3 rounded-full text-sm font-semibold bg-white text-[#05060D] hover:bg-[#F28B19] transition-colors min-h-[44px]"
              >
                {cta.label || 'Book Now'}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
