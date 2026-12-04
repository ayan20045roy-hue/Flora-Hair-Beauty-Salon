import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import SafeImage from './SafeImage';

export default function Contact({ preselectedService }) {
  const contact = siteConfig?.contact || {};
  const brand = siteConfig?.brand || {};
  const serviceOptions = useMemo(() => {
    const services = Array.isArray(siteConfig?.servicesSection?.items)
      ? siteConfig.servicesSection.items.map((item) => item.title)
      : [];
    const plans = Array.isArray(siteConfig?.pricing?.plans)
      ? siteConfig.pricing.plans.map((plan) => plan.title)
      : [];
    return Array.from(new Set([...services, ...plans]));
  }, []);

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    service: serviceOptions[0] || '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedPayload, setSubmittedPayload] = useState(null);

  useEffect(() => {
    if (!preselectedService) return;
    const match = serviceOptions.find((opt) =>
      opt.toLowerCase().includes(preselectedService.toLowerCase())
    );
    setFormData((prev) => ({
      ...prev,
      service: match || preselectedService,
    }));
    setSubmittedPayload(null);
  }, [preselectedService, serviceOptions]);

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (phoneDigits.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.service) {
      nextErrors.service = 'Please select a service.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    const summaryText = [
      `Hello ${brand.name || 'Veloura'}, I would like to request an appointment.`,
      `Name: ${formData.fullName.trim()}`,
      `Phone: ${formData.phone.trim()}`,
      `Email: ${formData.email.trim()}`,
      `Service: ${formData.service}`,
      formData.message.trim() ? `Notes: ${formData.message.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedPayload({
      summaryText,
      whatsappUrl: `https://wa.me/${contact.whatsappNumber || ''}?text=${encodeURIComponent(
        summaryText
      )}`,
      mailtoUrl: `mailto:${contact.email || ''}?subject=${encodeURIComponent(
        `Appointment Request - ${formData.service}`
      )}&body=${encodeURIComponent(summaryText)}`,
    });
  };

  const directWhatsappUrl = `https://wa.me/${contact.whatsappNumber || ''}?text=${encodeURIComponent(
    `Hello ${brand.name || 'Veloura'}, I would like to inquire about booking an appointment.`
  )}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-[#05060D] overflow-hidden"
    >
      {/* Full-bleed dark-faded salon photo backdrop matching Reference */}
      {contact.backgroundImage?.src && (
        <div aria-hidden="true" className="absolute inset-0">
          <SafeImage
            src={contact.backgroundImage.src}
            alt=""
            width={contact.backgroundImage.width || 680}
            height={contact.backgroundImage.height || 1020}
            loading="lazy"
            className="w-full h-full object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#05060D] via-[#05060D]/65 to-[#05060D]" />
        </div>
      )}

      <div className="relative z-10 max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Studio Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3.5">
                {siteConfig?.assets?.logoImage && (
                  <img
                    src={siteConfig.assets.logoImage}
                    alt={siteConfig.assets.logoAlt || brand.legalName || brand.name}
                    width={52}
                    height={52}
                    loading="lazy"
                    className="w-12 h-12 sm:w-13 sm:h-13 rounded-xl object-cover border border-[#292A33] shrink-0"
                  />
                )}
                <h2
                  id="contact-heading"
                  className="font-display font-bold text-2xl sm:text-3xl text-white"
                >
                  {brand.legalName || brand.name || 'Flora Hair & Beauty Salon'}
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#D1D1DA] leading-relaxed max-w-sm">
                {brand.shortDescription}
              </p>
            </div>

            <div className="space-y-3.5 text-xs sm:text-sm">
              {contact.address && (
                <a
                  href={contact.mapsUrl || '#contact'}
                  target={contact.mapsUrl ? '_blank' : undefined}
                  rel={contact.mapsUrl ? 'noopener noreferrer' : undefined}
                  className="flex items-start gap-3 text-[#E2E2E8] hover:text-[#F28B19] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#F28B19] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{contact.address}</span>
                </a>
              )}

              {contact.phoneDisplay && (
                <a
                  href={contact.phoneHref || '#contact'}
                  className="flex items-center gap-3 text-[#E2E2E8] hover:text-[#F28B19] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#F28B19] shrink-0" aria-hidden="true" />
                  <span>{contact.phoneDisplay}</span>
                </a>
              )}

              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-3 text-[#E2E2E8] hover:text-[#F28B19] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#F28B19] shrink-0" aria-hidden="true" />
                  <span>{contact.email}</span>
                </a>
              )}

              {Array.isArray(contact.openingHours) && contact.openingHours.length > 0 && (
                <div className="flex items-start gap-3 text-[#D1D1DA]">
                  <Clock className="w-4 h-4 text-[#F28B19] mt-0.5 shrink-0" aria-hidden="true" />
                  <div className="space-y-0.5">
                    {contact.openingHours.map((slot) => (
                      <p key={slot.days}>
                        <span className="text-white font-medium">{slot.days}:</span>{' '}
                        <span className="text-[#D1D1DA]">{slot.hours}</span>
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {contact.whatsappNumber && (
              <div className="pt-1">
                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-[#F28B19] text-[#05060D] hover:bg-[#FF9D33] transition-colors duration-200 min-h-[40px]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{contact.whatsappCtaLabel || 'Chat on WhatsApp'}</span>
                </a>
              </div>
            )}
          </div>

          {/* Right Column: Translucent Pill/Rounded Inputs over Studio Backdrop */}
          <div className="lg:col-span-7">
            {submittedPayload ? (
              <div className="rounded-2xl border border-white/15 bg-[#101116]/85 backdrop-blur-md p-6 sm:p-8 space-y-5 animate-fade-in">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-[#F28B19] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-white">
                      Booking message prepared
                    </p>
                    <p className="text-xs text-[#A7A7B0] leading-relaxed">
                      Send your prefilled request directly via WhatsApp or email to confirm your time slot with our desk.
                    </p>
                  </div>
                </div>

                <pre className="p-4 rounded-xl border border-white/10 bg-[#05060D]/80 text-xs text-[#D1D1DA] whitespace-pre-wrap font-sans leading-relaxed">
                  {submittedPayload.summaryText}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  {contact.whatsappNumber && (
                    <a
                      href={submittedPayload.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-[#F28B19] text-[#05060D] hover:bg-[#FF9D33] transition-colors min-h-[42px]"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                  )}

                  {contact.email && (
                    <a
                      href={submittedPayload.mailtoUrl}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-white text-[#05060D] hover:bg-[#F28B19] transition-colors min-h-[42px]"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Send via Email</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => setSubmittedPayload(null)}
                    className="inline-flex items-center justify-center px-4 py-2.5 rounded-full text-xs font-medium border border-white/20 text-[#D1D1DA] hover:text-white transition-colors min-h-[42px]"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label htmlFor="booking-name" className="block text-xs font-medium text-white mb-1.5">
                    Name <span className="text-[#F28B19]">*</span>
                  </label>
                  <input
                    id="booking-name"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Full Name"
                    className="w-full px-5 py-3 rounded-full bg-white/15 backdrop-blur-sm border border-white/15 text-sm text-white placeholder:text-white/60 focus:border-[#F28B19]"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-[#F28B19] pl-2">{errors.fullName}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="booking-phone" className="block text-xs font-medium text-white mb-1.5">
                      Phone <span className="text-[#F28B19]">*</span>
                    </label>
                    <input
                      id="booking-phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="Phone Number"
                      className="w-full px-5 py-3 rounded-full bg-white/15 backdrop-blur-sm border border-white/15 text-sm text-white placeholder:text-white/60 focus:border-[#F28B19]"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-[#F28B19] pl-2">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="booking-email" className="block text-xs font-medium text-white mb-1.5">
                      Email <span className="text-[#F28B19]">*</span>
                    </label>
                    <input
                      id="booking-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Email"
                      className="w-full px-5 py-3 rounded-full bg-white/15 backdrop-blur-sm border border-white/15 text-sm text-white placeholder:text-white/60 focus:border-[#F28B19]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#F28B19] pl-2">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="booking-service" className="block text-xs font-medium text-white mb-1.5">
                      Service Selection <span className="text-[#F28B19]">*</span>
                    </label>
                    <select
                      id="booking-service"
                      name="service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-5 py-3 rounded-full bg-white/15 backdrop-blur-sm border border-white/15 text-sm text-white focus:border-[#F28B19]"
                    >
                      {serviceOptions.map((option) => (
                        <option key={option} value={option} className="bg-[#15161D] text-white">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="booking-message" className="block text-xs font-medium text-white mb-1.5">
                      Message / Preferred Time
                    </label>
                    <input
                      id="booking-message"
                      name="message"
                      type="text"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Preferred day or notes"
                      className="w-full px-5 py-3 rounded-full bg-white/15 backdrop-blur-sm border border-white/15 text-sm text-white placeholder:text-white/60 focus:border-[#F28B19]"
                    />
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-7 py-3 rounded-full text-xs sm:text-sm font-semibold bg-white text-[#05060D] hover:bg-[#F28B19] transition-colors duration-200 whitespace-nowrap min-h-[42px]"
                  >
                    Book Now
                  </button>

                  {contact.formNotice && (
                    <p className="text-[11px] text-[#D1D1DA]/80 leading-snug max-w-sm">
                      {contact.formNotice}
                    </p>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
