import { siteConfig } from '../data/siteConfig';

/**
 * Builds a prefilled WhatsApp booking URL using the centralized whatsappNumber
 * and brand name from siteConfig.js.
 */
export function getWhatsAppBookingUrl(serviceName = '', note = '') {
  const brandName = siteConfig?.brand?.legalName || siteConfig?.brand?.name || 'Flora Hair & Beauty Salon';
  const rawNumber = String(siteConfig?.contact?.whatsappNumber || '').replace(/\D/g, '');

  const lines = [
    `Hello ${brandName}, I would like to book an appointment.`,
    serviceName ? `Service / Package: ${serviceName}` : null,
    note ? `Details: ${note}` : null,
  ].filter(Boolean);

  const message = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${rawNumber}?text=${message}`;
}
