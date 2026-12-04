import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

function upsertMeta(selector, attributes) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    document.head.appendChild(element);
  }
  Object.entries(attributes).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      element.setAttribute(key, String(value));
    }
  });
}

export default function SeoHead({ currentPath = '/', isNotFound = false }) {
  useEffect(() => {
    const seo = siteConfig?.seo || {};
    const brand = siteConfig?.brand || {};
    const contact = siteConfig?.contact || {};
    const services = Array.isArray(siteConfig?.servicesSection?.items)
      ? siteConfig.servicesSection.items
      : [];
    const articles = Array.isArray(siteConfig?.blog?.articles)
      ? siteConfig.blog.articles
      : [];
    const faqItems = Array.isArray(siteConfig?.faq?.items)
      ? siteConfig.faq.items
      : [];

    const origin =
      typeof window !== 'undefined' && window.location.origin
        ? window.location.origin
        : seo.siteUrl || '';
    const canonicalUrl = `${origin}${currentPath || '/'}`;

    const routeMeta = {
      '/about': {
        title: `About Us – ${brand.name || 'Veloura'}`,
        description: siteConfig?.about?.intro || seo.description,
      },
      '/services': {
        title: `Services – ${brand.name || 'Veloura'}`,
        description: siteConfig?.servicesSection?.subheading || seo.description,
      },
      '/gallery': {
        title: `Gallery – ${brand.name || 'Veloura'}`,
        description: siteConfig?.gallery?.description || seo.description,
      },
      '/pricing': {
        title: `Pricing – ${brand.name || 'Veloura'}`,
        description: siteConfig?.pricing?.subheading || seo.description,
      },
    };

    const activeRouteMeta = routeMeta[currentPath] || {};
    const pageTitle = isNotFound
      ? `Page Not Found – ${brand.name || 'Veloura'}`
      : activeRouteMeta.title || seo.title || brand.name || 'Veloura';
    const pageDesc = activeRouteMeta.description || seo.description || brand.shortDescription || '';

    document.title = pageTitle;
    upsertMeta('meta[name="description"]', { name: 'description', content: pageDesc });
    upsertMeta('meta[name="robots"]', {
      name: 'robots',
      content: isNotFound ? 'noindex, nofollow' : 'index, follow',
    });

    if (Array.isArray(seo.keywords) && seo.keywords.length > 0) {
      upsertMeta('meta[name="keywords"]', {
        name: 'keywords',
        content: seo.keywords.join(', '),
      });
    }

    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: pageTitle });
    upsertMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: pageDesc,
    });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
    upsertMeta('meta[property="og:site_name"]', {
      property: 'og:site_name',
      content: brand.legalName || brand.name || 'Veloura',
    });
    if (seo.ogImage) {
      upsertMeta('meta[property="og:image"]', {
        property: 'og:image',
        content: `${origin}${seo.ogImage}`,
      });
    }

    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: pageTitle });
    upsertMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: pageDesc,
    });

    let canonicalLink = document.head.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    if (isNotFound) return;

    const salonId = `${origin}/#salon`;
    const websiteId = `${origin}/#website`;

    const graph = [
      {
        '@type': [seo.schema?.type || 'BeautySalon', 'LocalBusiness', 'Organization'],
        '@id': salonId,
        name: brand.legalName || brand.name,
        url: origin,
        description: seo.description || pageDesc,
        telephone: contact.phoneDisplay || undefined,
        email: contact.email || undefined,
        priceRange: seo.schema?.priceRange || undefined,
        logo: siteConfig?.assets?.logoImage
          ? `${origin}${siteConfig.assets.logoImage}`
          : undefined,
        image: seo.ogImage ? `${origin}${seo.ogImage}` : undefined,
        address: seo.schema?.address
          ? {
              '@type': 'PostalAddress',
              streetAddress: seo.schema.address.streetAddress,
              addressLocality: seo.schema.address.addressLocality,
              addressRegion: seo.schema.address.addressRegion,
              postalCode: seo.schema.address.postalCode,
              addressCountry: seo.schema.address.addressCountry,
            }
          : contact.address
          ? {
              '@type': 'PostalAddress',
              streetAddress: contact.address,
            }
          : undefined,
        aggregateRating:
          seo.includeAggregateRating && seo.aggregateRating
            ? {
                '@type': 'AggregateRating',
                ratingValue: seo.aggregateRating.ratingValue,
                reviewCount: seo.aggregateRating.reviewCount,
                bestRating: seo.aggregateRating.bestRating || '5',
              }
            : undefined,
        openingHoursSpecification: Array.isArray(seo.schema?.openingHoursSpecification)
          ? seo.schema.openingHoursSpecification.map((spec) => ({
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: spec.dayOfWeek,
              opens: spec.opens,
              closes: spec.closes,
            }))
          : undefined,
        sameAs: Array.isArray(contact.socialLinks)
          ? contact.socialLinks.map((s) => s.href).filter(Boolean)
          : undefined,
        hasOfferCatalog:
          services.length > 0
            ? {
                '@type': 'OfferCatalog',
                name: siteConfig?.servicesSection?.heading || 'Salon Services',
                itemListElement: services.map((srv) => ({
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: srv.title,
                    description: srv.description,
                    serviceType: srv.category,
                    provider: { '@id': salonId },
                  },
                })),
              }
            : undefined,
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: origin,
        name: brand.name,
        description: seo.description || pageDesc,
        publisher: { '@id': salonId },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: origin },
          { '@type': 'ListItem', position: 2, name: 'About Us', item: `${origin}/about` },
          { '@type': 'ListItem', position: 3, name: 'Services', item: `${origin}/services` },
          { '@type': 'ListItem', position: 4, name: 'Gallery', item: `${origin}/gallery` },
          { '@type': 'ListItem', position: 5, name: 'Pricing', item: `${origin}/pricing` },
        ],
      },
    ];

    if (faqItems.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      });
    }

    if (articles.length > 0) {
      articles.forEach((article) => {
        graph.push({
          '@type': 'Article',
          headline: article.title,
          description: article.excerpt,
          articleSection: article.category,
          image: article.image?.src ? `${origin}${article.image.src}` : undefined,
          author: { '@id': salonId },
          publisher: { '@id': salonId },
        });
      });
    }

    const schemaPayload = {
      '@context': 'https://schema.org',
      '@graph': graph,
    };

    let jsonLdScript = document.getElementById('veloura-structured-data');
    if (!jsonLdScript) {
      jsonLdScript = document.createElement('script');
      jsonLdScript.id = 'veloura-structured-data';
      jsonLdScript.type = 'application/ld+json';
      document.head.appendChild(jsonLdScript);
    }
    jsonLdScript.textContent = JSON.stringify(schemaPayload);
  }, [currentPath, isNotFound]);

  return null;
}
