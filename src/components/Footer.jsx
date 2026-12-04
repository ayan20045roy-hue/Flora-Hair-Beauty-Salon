import { Instagram, Facebook, Youtube } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

const SOCIAL_ICON_MAP = {
  Instagram,
  Facebook,
  YouTube: Youtube,
};

export default function Footer({ onNavigate }) {
  const brand = siteConfig?.brand || {};
  const footer = siteConfig?.footer || {};
  const socialLinks = Array.isArray(siteConfig?.contact?.socialLinks)
    ? siteConfig.contact.socialLinks
    : [];
  const quickLinks = Array.isArray(footer.quickLinks) ? footer.quickLinks : [];
  const currentYear = new Date().getFullYear();

  const handleNav = (event, href) => {
    if (typeof onNavigate === 'function' && href.startsWith('/')) {
      event.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <footer className="bg-[#05060D] border-t border-[#292A33]/70 py-8">
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-4 text-center">
        {quickLinks.length > 0 && (
          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-5">
            {quickLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNav(e, link.href)}
                className="text-xs text-[#A7A7B0] hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}

        <p className="text-xs text-[#A7A7B0]">
          {currentYear} © Copyright {brand.name || 'Veloura'}. {footer.copyrightText || 'All rights reserved.'}
        </p>

        {socialLinks.length > 0 && (
          <div className="flex items-center justify-center gap-2.5">
            {socialLinks.map((social) => {
              const Icon = SOCIAL_ICON_MAP[social.name] || Instagram;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${brand.name || 'Veloura'} on ${social.name}`}
                  className="w-7 h-7 rounded bg-white text-[#05060D] hover:bg-[#F28B19] flex items-center justify-center transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        )}
      </div>
    </footer>
  );
}
