/**
 * ============================================================================
 * FLORA HAIR & BEAUTY SALON — CENTRALIZED WEBSITE CONFIGURATION
 * ============================================================================
 * Edit this single file to update every text, image, price, contact detail,
 * service, gallery photo, article, testimonial, FAQ, and SEO metadata across
 * the entire website. No component files need to be modified for content updates.
 */

export const siteConfig = {
  // --------------------------------------------------------------------------
  // 1. WEBSITE NAME & BRAND DETAILS
  // --------------------------------------------------------------------------
  brand: {
    name: 'Flora',
    legalName: 'Flora Hair & Beauty Salon',
    tagline: 'Best Hair Salon & Beauty Parlour in Serampore',
    shortDescription:
      'Located at Sweetyplaza Building, Serampore, Flora Hair & Beauty Salon offers keratin & straightening, hair spa, HydraFacial skincare, permanent makeup, bridal artistry, and attentive hospitality.',
    foundedYear: 2026,
    currencySymbol: '₹',
    currencyCode: 'INR',
  },

  // --------------------------------------------------------------------------
  // 2. LOGO & FAVICON PATHS
  // --------------------------------------------------------------------------
  assets: {
    favicon: '/assets/aistudio/image_24fd5933.png',
    logoAlt: 'Flora Hair & Beauty Salon Logo',
    // Set logoImage to an image path (e.g. '/assets/aistudio/image_24fd5933.png')
    // or keep null for wordmark only.
    logoImage: '/assets/aistudio/image_24fd5933.png',
  },

  // --------------------------------------------------------------------------
  // 3. NAVIGATION MENU
  // --------------------------------------------------------------------------
  navigation: {
    links: [
      { label: 'Home', href: '/' },
      { label: 'About Us', href: '/about' },
      { label: 'Services', href: '/services' },
      { label: 'Gallery', href: '/gallery' },
      { label: 'Pricing', href: '/pricing' },
    ],
    cta: {
      label: 'Book Now',
      href: '#whatsapp-booking',
    },
  },

  // --------------------------------------------------------------------------
  // 4, 5, 6. HERO HEADING, DESCRIPTION, IMAGE & CTA
  // --------------------------------------------------------------------------
  hero: {
    kicker: 'Serampore · Hair · Skin · Bridal & Permanent Makeup',
    headlineStart: 'Where Beauty Meets',
    headlineAccent: 'Confidence',
    description:
      'Experience keratin smoothing, precision hair straightening, relaxing hair spas, clinical skincare, and bridal artistry at Serampore’s trusted Flora Hair & Beauty Salon.',
    primaryCta: {
      label: 'Book Now',
      href: '#whatsapp-booking',
    },
    secondaryCta: {
      label: 'Explore Services',
      href: '/services',
    },
    image: {
      src: '/assets/aistudio/image_b0f4e8ef.png',
      alt: 'Glossy caramel waves and precision hair styling at Flora Hair & Beauty Salon in Serampore',
      width: 767,
      height: 1020,
    },
    showcaseSlides: [
      {
        label: 'Signature Hair & Keratin',
        caption: 'Dimensional caramel waves & mirror-gloss smoothing',
        src: '/assets/aistudio/image_b0f4e8ef.png',
        alt: 'Glossy caramel waves styled at Flora Hair & Beauty Salon',
        width: 767,
        height: 1020,
      },
      {
        label: 'Bridal & Permanent Makeup',
        caption: 'Editorial emerald shimmer & velvet rose bridal look',
        src: '/assets/aistudio/image_5467ea7b.png',
        alt: 'Editorial bridal eye and lip makeup portrait at Flora Hair & Beauty Salon',
        width: 765,
        height: 1020,
      },
      {
        label: 'Hair Straightening',
        caption: 'Ultra-sleek frizz-free hair straightening results',
        src: '/assets/aistudio/image_25a0d9b4.png',
        alt: 'Sleek glossy straight hair transformations inside Flora Hair & Beauty Salon Serampore',
        width: 1360,
        height: 765,
      },
    ],
    socialProof: {
      caption: '4.8 ★ rated across 446 Google reviews in Serampore for hair care, keratin & warm hospitality.',
      avatars: [
        {
          src: '/assets/aistudio/image_5467ea7b.png',
          alt: 'Bridal eye and lip makeup finish at Flora Salon',
        },
        {
          src: '/assets/aistudio/image_b0f4e8ef.png',
          alt: 'Caramel waves hair styling finish at Flora Salon',
        },
        {
          src: '/assets/aistudio/image_da1e8f75.png',
          alt: 'Client blow-dry session at Flora Hair & Beauty Salon',
        },
      ],
    },
  },

  // --------------------------------------------------------------------------
  // 7. ABOUT SECTION & BUSINESS STATISTICS
  // --------------------------------------------------------------------------
  about: {
    heading: 'More Than a Salon, An Experience',
    intro:
      'At Flora Hair & Beauty Salon in Serampore, every visit starts with attentive listening, honest guidance, and warm hospitality—with zero hidden or extra charges.',
    expandedStory:
      'Conveniently located on the 2nd Floor of Sweetyplaza Building beside the old 3 no. Busstand on Rajendra Bag Road, our specialists—including Pappu, Jhuma, Samir, and Flora—focus on restoring hair health through keratin and straightening treatments, relaxing hair spas, HydraFacial skin care, permanent makeup, and bridal transformations.',
    ctaLabel: 'Read More',
    ctaCloseLabel: 'Show Less',
    statsDisclaimer: 'Rating and review count from Google listing; other highlights editable in siteConfig.js',
    stats: [
      {
        value: '4.8',
        label: 'Google Rating',
        description: 'Consistent guest satisfaction for service quality, hygiene, and polite staff behaviour.',
      },
      {
        value: '446+',
        label: 'Google Reviews',
        description: 'Real feedback from clients across Serampore, New Alipore, and nearby neighbourhoods.',
      },
      {
        value: '15k+',
        label: 'Services Completed',
        description: 'Hair straightening, keratin smoothing, hair spas, facials, and bridal makeovers.',
      },
      {
        value: '12+',
        label: 'Beauty Specialists',
        description: 'Caring stylists, skin therapists, permanent makeup artists, and bridal experts.',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 8 & 9. SERVICE CATEGORIES, NAMES, DESCRIPTIONS & IMAGES
  // --------------------------------------------------------------------------
  servicesSection: {
    heading: 'Our Signature Services',
    subheading:
      'From frizz-control keratin and hair straightening to clinical HydraFacial rituals, permanent makeup, and bridal care in Serampore.',
    ctaLabel: 'Book Now',
    categories: ['Hair Care', 'Nail & Hand Art', 'Skincare', 'Makeup', 'Bridal', 'Grooming'],
    items: [
      {
        id: 'hair-care',
        category: 'Hair Care',
        title: 'Hair Care, Keratin & Straightening',
        description:
          'Custom haircuts, frizz-taming keratin treatments, sleek straightening, dimensional balayage, and restorative hair spa sessions.',
        highlights: ['Keratin & Straightening', 'Balayage & Hair Color', 'Hair Spa & Haircut'],
        image: {
          src: '/assets/aistudio/image_b0f4e8ef.png',
          alt: 'Glossy caramel brown layered curls styled at Flora Hair & Beauty Salon',
          width: 767,
          height: 1020,
        },
      },
      {
        id: 'nail-art',
        category: 'Nail & Hand Art',
        title: 'Nail Art & Bridal Mehndi',
        description:
          'Custom gel extensions, cuticle restoration, spa manicures, and intricate bridal mehndi artistry for celebrations.',
        highlights: ['Gel Polish & Extensions', 'Spa Manicure & Pedicure', 'Bridal Mehndi Artistry'],
        image: {
          src: '/assets/aistudio/image_f7b67ad9.png',
          alt: 'Detailed traditional bridal mehndi and hand care design at Flora Salon',
          width: 625,
          height: 1020,
        },
      },
      {
        id: 'skincare',
        category: 'Skincare',
        title: 'Skincare & HydraFacials',
        description:
          'Multi-step HydraFacial cleansing, deep hydration infusions, barrier repair, and targeted radiance facials.',
        highlights: ['HydraFacial Skin Ritual', 'Deep Pore Detox', 'Radiance & Barrier Care'],
        image: {
          src: '/assets/aistudio/image_af265a14.png',
          alt: 'Multi-step clinical HydraFacial skin management machine at Flora Hair & Beauty Salon',
          width: 680,
          height: 1020,
        },
      },
      {
        id: 'makeup-beauty',
        category: 'Makeup',
        title: 'Makeup & Permanent Makeup',
        description:
          'Soft-glam occasion makeup and precision permanent makeup services delivered with patient, attentive care.',
        highlights: ['Permanent Makeup Services', 'HD Party & Event Glam', 'Skin-First Prep'],
        image: {
          src: '/assets/aistudio/image_53812ae7.png',
          alt: 'Makeup artist applying soft-glam eye makeup with brush at Flora Salon',
          width: 471,
          height: 1020,
        },
      },
      {
        id: 'bridal-makeup',
        category: 'Bridal',
        title: 'Bridal Makeup',
        description:
          'Complete bridal transformations combining waterproof HD finishes, saree draping, hairstyling, and pre-bridal preparation.',
        highlights: ['Bridal Trial & Consultation', 'HD & Airbrush Finish', 'Saree & Dupatta Draping'],
        image: {
          src: '/assets/aistudio/image_5467ea7b.png',
          alt: 'Close-up editorial emerald shimmer eye and rose lip bridal makeup at Flora Salon',
          width: 765,
          height: 1020,
        },
      },
      {
        id: 'grooming',
        category: 'Grooming',
        title: 'Hair Spa & Grooming',
        description:
          'Restorative hair spa massages, scalp conditioning, blow-dries, and polished personal grooming in a friendly atmosphere.',
        highlights: ['Nourishing Hair Spa', 'Scalp Detox Ritual', 'Precision Blowdry & Trim'],
        image: {
          src: '/assets/aistudio/image_da1e8f75.png',
          alt: 'Stylist performing a precision blow-dry session in Flora Hair & Beauty Salon mirror',
          width: 680,
          height: 1020,
        },
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 10. WHY CHOOSE US FEATURES
  // --------------------------------------------------------------------------
  whyChooseUs: {
    heading: 'Because You Deserve the Best',
    features: [
      {
        id: 'expert-stylists',
        icon: 'scissors',
        title: 'Expert Stylists',
        description:
          'Trusted specialists like Pappu, Jhuma, Samir, and Flora deliver tailored hair, skin, and permanent makeup results.',
      },
      {
        id: 'best-products',
        icon: 'award',
        title: 'Best Products',
        description:
          'We use authentic salon-grade keratin, straightening, and clinical skincare formulas chosen for lasting hair health.',
      },
      {
        id: 'best-service',
        icon: 'sparkles',
        title: 'Polite & Caring Staff',
        description:
          'Praised across 446+ reviews for warm, respectful hospitality, transparent pricing, and comfortable sessions.',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 11. GALLERY IMAGES
  // --------------------------------------------------------------------------
  gallery: {
    heading: 'Our Work Speaks for Itself',
    description:
      'Step inside Flora Hair & Beauty Salon in Serampore—explore recent hair straightening, keratin transformations, balayage waves, skincare, and bridal artistry.',
    viewAllLabel: 'View All',
    showLessLabel: 'Show Less',
    initialCount: 6,
    categories: ['All', 'Hair Care', 'Makeup & Bridal', 'Skincare'],
    items: [
      {
        id: 'gal-1',
        category: 'Hair Care',
        title: 'Mirror-Shine Straightening',
        caption: 'Dual client sleek hair straightening finish with natural movement.',
        src: '/assets/aistudio/image_25a0d9b4.png',
        alt: 'Two clients showing smooth glass-shine straight hair results at Flora Salon',
        width: 1360,
        height: 765,
      },
      {
        id: 'gal-2',
        category: 'Hair Care',
        title: 'Caramel Layered Waves',
        caption: 'Warm chestnut gloss paired with soft bouncy salon curls.',
        src: '/assets/aistudio/image_b0f4e8ef.png',
        alt: 'Rich caramel brown glossy waves styled after hair coloring at Flora Salon',
        width: 767,
        height: 1020,
      },
      {
        id: 'gal-3',
        category: 'Hair Care',
        title: 'Before & After Keratin',
        caption: 'Frizz-control keratin treatment restoring soft, manageable texture.',
        src: '/assets/aistudio/image_5dacb65c.png',
        alt: 'Before and after keratin hair smoothing transformation at Flora Salon',
        width: 1020,
        height: 1020,
      },
      {
        id: 'gal-4',
        category: 'Makeup & Bridal',
        title: 'Bridal Emerald & Rose Glam',
        caption: 'Luminous bridal eye shimmer paired with velvet rose lip color.',
        src: '/assets/aistudio/image_5467ea7b.png',
        alt: 'Editorial close-up of bridal emerald eyeshadow and magenta lip makeup',
        width: 765,
        height: 1020,
      },
      {
        id: 'gal-5',
        category: 'Skincare',
        title: 'HydraFacial Skin Suite',
        caption: 'Multi-step clinical skin management station for deep hydration.',
        src: '/assets/aistudio/image_af265a14.png',
        alt: 'Clinical HydraFacial facial treatment machine at Flora Hair & Beauty Salon',
        width: 680,
        height: 1020,
      },
      {
        id: 'gal-6',
        category: 'Makeup & Bridal',
        title: 'Traditional Bridal Mehndi',
        caption: 'Hand-drawn botanical and geometric henna artistry for bridal ceremonies.',
        src: '/assets/aistudio/image_f7b67ad9.png',
        alt: 'Intricate symmetrical bridal henna mehndi design on both forearms and palms',
        width: 625,
        height: 1020,
      },
      {
        id: 'gal-7',
        category: 'Hair Care',
        title: 'Sunlit Balayage Curls',
        caption: 'Hand-painted amber highlights blended seamlessly into dark roots.',
        src: '/assets/aistudio/image_2dcfe181.png',
        alt: 'Golden caramel balayage ombre curls finished at Flora Salon',
        width: 473,
        height: 1020,
      },
      {
        id: 'gal-8',
        category: 'Makeup & Bridal',
        title: 'Studio Brush Application',
        caption: 'Precision blending and skin-first prep for long-wear event makeup.',
        src: '/assets/aistudio/image_53812ae7.png',
        alt: 'Artist applying cheek and eye makeup to a client at Flora Salon',
        width: 471,
        height: 1020,
      },
      {
        id: 'gal-9',
        category: 'Hair Care',
        title: 'Signature Salon Blowout',
        caption: 'Dedicated one-on-one blow-dry styling in our Sweetyplaza studio.',
        src: '/assets/aistudio/image_da1e8f75.png',
        alt: 'Hair stylist blow-drying a client hair inside Flora Hair & Beauty Salon Serampore',
        width: 680,
        height: 1020,
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 12. PRICING PLANS & PRICES (Editable Demonstration Menu Values)
  // --------------------------------------------------------------------------
  pricing: {
    heading: 'Luxury Made Affordable',
    subheading:
      'Transparent menu rates with no surprise extra charges. Sample starting figures below are editable in siteConfig.js.',
    ctaLabel: 'Get Started',
    plans: [
      {
        id: 'pricing-hair',
        title: 'Hair Care, Keratin & Straightening',
        packageLabel: 'Complete Hair Refresh',
        packagePrice: '₹2,200',
        packagePeriod: 'session',
        items: [
          { name: 'Haircut & Hair Spa', price: 'from ₹500' },
          { name: 'Hair Coloring & Gloss', price: 'from ₹1,500' },
          { name: 'Keratin & Straightening', price: 'from ₹2,200' },
        ],
      },
      {
        id: 'pricing-skin',
        title: 'Skincare & Facials',
        packageLabel: 'Signature Glow Ritual',
        packagePrice: '₹3,500',
        packagePeriod: 'session',
        items: [
          { name: 'HydraFacial Deep Cleanse', price: 'from ₹1,800' },
          { name: 'De-Tan & Brightening Cleanup', price: 'from ₹800' },
          { name: 'Collagen Hydration Mask', price: 'from ₹1,200' },
        ],
      },
      {
        id: 'pricing-makeup',
        title: 'Bridal & Permanent Makeup',
        packageLabel: 'Bridal Signature Package',
        packagePrice: '₹14,500',
        packagePeriod: 'package',
        items: [
          { name: 'HD Party & Occasion Makeup', price: 'from ₹2,500' },
          { name: 'Permanent Makeup Consultation', price: 'from ₹5,500' },
          { name: 'Full Bridal Makeup & Draping', price: 'from ₹12,000' },
        ],
      },
      {
        id: 'pricing-nails',
        title: 'Nail Art & Grooming',
        packageLabel: 'Hand, Foot & Spa Combo',
        packagePrice: '₹3,200',
        packagePeriod: 'session',
        items: [
          { name: 'Gel Manicure & Nail Art', price: 'from ₹900' },
          { name: 'Luxury Spa Pedicure', price: 'from ₹1,100' },
          { name: 'Bridal Mehndi & Hand Care', price: 'from ₹2,500' },
        ],
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 13. BLOG / BEAUTY TIPS ARTICLES
  // --------------------------------------------------------------------------
  blog: {
    heading: 'More Than a Salon, An Experience',
    subheading:
      'Practical care notes from our Serampore stylists and skin therapists to help you maintain salon results between visits.',
    viewAllLabel: 'View All',
    showLessLabel: 'Show Less',
    readMoreLabel: 'Read More',
    articles: [
      {
        id: 'everyday-makeup-tips',
        category: 'Makeup',
        date: 'March 12, 2026',
        readTime: '4 min read',
        title: 'Simple Everyday Makeup Tips for Long-Wear Radiance',
        excerpt:
          'How lightweight hydration, thin base layering, and strategic setting keep your everyday finish fresh in humid weather.',
        image: {
          src: '/assets/aistudio/image_53812ae7.png',
          alt: 'Makeup artist applying brush blush and eye makeup in studio',
          width: 471,
          height: 1020,
        },
        content: [
          'Great makeup always starts five minutes before the first brush touches your skin. Applying a lightweight humectant serum followed by a breathable moisturizer ensures foundation glides evenly and resists creasing around the eyes and smile lines.',
          'Instead of sweeping full-coverage foundation across the entire face, place thin layers only where tone correction is needed and blend outward with a damp sponge. This keeps natural skin texture visible while maintaining crisp coverage in photos.',
          'Lock the T-zone lightly with finely milled translucent powder using a small tapered brush, then finish with a hydrating mist so the complexion settles into a soft satin sheen.',
        ],
      },
      {
        id: 'skincare-secrets-glow',
        category: 'Skincare',
        date: 'March 18, 2026',
        readTime: '5 min read',
        title: 'Skincare Secrets for a Lasting Glow',
        excerpt:
          'Why gentle exfoliation, clinical hydration facials, and daily barrier protection outperform harsh overnight scrubs.',
        image: {
          src: '/assets/aistudio/image_af265a14.png',
          alt: 'Modern HydraFacial skin management machine inside Flora salon',
          width: 680,
          height: 1020,
        },
        content: [
          'Dullness is rarely solved by stripping the skin barrier. Over-exfoliating with gritty scrubs creates micro-irritation that triggers uneven texture and redness, especially in humid city environments.',
          'Monthly clinical hydra-dermabrasion gently clears congested pores using vortex suction while simultaneously infusing peptides, hyaluronic acid, and antioxidants.',
          'Between studio facials, keep your home routine consistent: a pH-balanced cleanser, vitamin C in the morning, broad-spectrum SPF 50 every day, and a ceramide-rich night cream.',
        ],
      },
      {
        id: 'keep-hair-healthy',
        category: 'Hair Care',
        date: 'March 24, 2026',
        readTime: '4 min read',
        title: 'How to Keep Your Hair Healthy After Keratin & Straightening',
        excerpt:
          'Essential post-keratin and hair spa habits that preserve smoothness, prevent damage, and keep lengths soft and shiny.',
        image: {
          src: '/assets/aistudio/image_b0f4e8ef.png',
          alt: 'Healthy glossy layered waves styled at Flora Hair & Beauty Salon',
          width: 767,
          height: 1020,
        },
        content: [
          'Whether you wear sleek straightened lengths or soft keratin waves, thermal protection is non-negotiable. Always mist a heat shield before blow-drying or styling, and avoid excessive heat.',
          'Switch to sulfate-free cleansers and lukewarm rinses to stop keratin proteins and color pigments from washing out prematurely. Concentrate shampoo at the scalp and apply nourishing masks from mid-length to ends.',
          'Schedule a hair spa and micro-trim every 8 to 10 weeks so your hair remains soft, shiny, and effortless to manage.',
        ],
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 14. REAL CUSTOMER TESTIMONIALS (Flora Hair & Beauty Salon Google Reviews)
  // --------------------------------------------------------------------------
  testimonials: {
    heading: 'Hear from the Flora Family',
    ratingSummary: '4.8 ★ across 446 Google reviews',
    disclaimer: 'Real client reviews shared for Flora Hair & Beauty Salon, Serampore.',
    items: [
      {
        id: 'rev-1',
        name: 'Tuhina Sanyal',
        service: '3 reviews · Google Review',
        date: '4 months ago',
        rating: 5.0,
        quote:
          'Excellent service & well behaved staffs....i am extremely overwhelmed.',
      },
      {
        id: 'rev-2',
        name: 'Sweta Bhagat',
        service: 'Hair Service · Google Review',
        date: '10 months ago',
        rating: 5.0,
        quote:
          'I’m very happy and satisfied with their service! The staff was extremely polite, friendly, and professional. They listened carefully to what I wanted and delivered exactly that. My hair looks amazing, and they didn’t even charge any extra amount — highly recommended!',
      },
      {
        id: 'rev-3',
        name: 'Srijita Banerjee',
        service: 'Keratin Treatment · Google Review',
        date: '1 year ago',
        rating: 5.0,
        quote:
          'Lovely experience. I took keratin treatment and it is really satisfying, I just loved it. All staffs are well behaved and caring, especially amazing service by Pappu da. Highly recommended.',
      },
      {
        id: 'rev-4',
        name: 'Sutrishna Mukherjee',
        service: 'Local Guide · 9 reviews',
        date: '1 year ago',
        rating: 5.0,
        quote:
          'Had an excellent experience at this Salon. Jhuma was incredibly attentive and made sure I felt comfortable throughout the entire session. Her caring nature and professional approach truly enhanced the overall experience.',
      },
      {
        id: 'rev-5',
        name: 'Ushree Roy',
        service: 'Hair Treatment · Local Guide',
        date: '3 years ago',
        rating: 5.0,
        quote:
          'Excellent experience it was. My hair was totally damaged and after this treatment I am feeling really awesome. Thank you so so much Mr. Pappu, you did such a great job. Their behavior is also very good. Totally recommend.',
      },
      {
        id: 'rev-6',
        name: 'Arpita Banerjee',
        service: 'From Chetla, New Alipore',
        date: '7 months ago',
        rating: 5.0,
        quote:
          'Spellbound, thanks a lot Flora and Samir, I will definitely come again, much love.',
      },
      {
        id: 'rev-7',
        name: 'Paromita Saha',
        service: 'Hair Spa & Haircut · 7 reviews',
        date: '9 months ago',
        rating: 5.0,
        quote:
          'Did hair spa and haircut, it was really nice and the behavior of the staffs were also great. Recommend.',
      },
      {
        id: 'rev-8',
        name: 'Sritam Kumar',
        service: 'Hair Treatment · 3 reviews',
        date: '1 year ago',
        rating: 5.0,
        quote:
          'My wife recently had a hair treatment and she is genuinely impressed with the results. Her hair feels softer, looks shinier, and is noticeably more manageable. I highly recommend Flora Hair & Beauty Salon.',
      },
      {
        id: 'rev-9',
        name: 'Antora Dhar',
        service: 'Permanent Makeup · 3 reviews',
        date: '6 months ago',
        rating: 5.0,
        quote:
          'Good service and friendly. Thank you Jhuma mam.',
      },
      {
        id: 'rev-10',
        name: 'SAMpriti',
        service: 'Local Guide · 17 reviews',
        date: '2 years ago',
        rating: 5.0,
        quote:
          'It is a great experience, very satisfied on service and guidance. Very well behaved, will visit again surely.',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // FAQ SECTION (Technical & AI Search Optimization)
  // --------------------------------------------------------------------------
  faq: {
    heading: 'Frequently Asked Questions',
    subheading:
      'Helpful details about Flora Hair & Beauty Salon in Serampore, treatments, pricing transparency, and booking.',
    items: [
      {
        question: 'Where is Flora Hair & Beauty Salon located?',
        answer:
          'We are located at 2nd Floor, Sweetyplaza Building, Right Turn, 1, Rajendra Bag Rd, beside old 3 no. Busstand, Serampore, West Bengal 712201, India.',
      },
      {
        question: 'What beauty and hair services does Flora Salon provide?',
        answer:
          'We offer keratin treatments, hair straightening, precision haircuts, hair spa therapy, balayage and hair coloring, HydraFacial skincare facials, permanent makeup, nail art, bridal mehndi, and bridal makeup.',
      },
      {
        question: 'How can I book an appointment?',
        answer:
          'Click any Book Now button on this site to open a prefilled WhatsApp message directly with our salon desk, or submit the quick booking form below.',
      },
      {
        question: 'Are there any hidden extra charges after treatment?',
        answer:
          'No. We believe in transparent consultations before starting any hair or beauty service so you know the full scope and pricing upfront with no surprise extra charges.',
      },
      {
        question: 'Does the salon offer keratin, straightening, and bridal makeup?',
        answer:
          'Yes. Keratin treatments, hair straightening, hair spa, permanent makeup, and bridal packages are among our most requested services in Serampore.',
      },
      {
        question: "What are the salon's opening hours?",
        answer:
          'We welcome guests Tuesday through Sunday from 10:00 AM to 8:30 PM, with Monday bridal appointments available by prior confirmation.',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 15, 16, 17, 18, 22. CONTACT, ADDRESS, WHATSAPP, SOCIALS & OPENING HOURS
  // --------------------------------------------------------------------------
  contact: {
    heading: 'Book Your Studio Visit',
    subheading:
      'Select your preferred service below to prepare an instant WhatsApp or email booking request with our Serampore salon desk.',
    backgroundImage: {
      src: '/assets/aistudio/image_da1e8f75.png',
      alt: 'Flora Hair & Beauty Salon interior in Serampore',
      width: 680,
      height: 1020,
    },
    address:
      '2nd Floor, Sweetyplaza building, Right Turn, 1, Rajendra Bag Rd, beside old 3 no.Busstand, Serampore, West Bengal 712201, India',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Flora+Hair+%26+Beauty+Salon+Sweetyplaza+building+Rajendra+Bag+Rd+Serampore+West+Bengal+712201',
    phoneDisplay: '+91 98765 43210',
    phoneHref: 'tel:+919876543210',
    email: 'contact@florahairbeautysalon.in',
    // Digits only with country code for WhatsApp wa.me links (replace with official salon WhatsApp number)
    whatsappNumber: '919876543210',
    whatsappCtaLabel: 'Chat on WhatsApp',
    openingHours: [
      { days: 'Tue – Sun', hours: '10:00 AM – 8:30 PM' },
      { days: 'Monday', hours: 'By Bridal Appointment' },
    ],
    socialLinks: [
      { name: 'Instagram', href: 'https://www.instagram.com/florahairbeauty', handle: '@florahairbeauty' },
      { name: 'Facebook', href: 'https://facebook.com', handle: 'Flora Hair & Beauty Salon' },
      { name: 'YouTube', href: 'https://youtube.com', handle: 'Flora Salon Serampore' },
    ],
    formNotice:
      'No data is stored on an external server. Submitting prepares a prefilled WhatsApp message or email draft directly with our salon desk.',
  },

  // --------------------------------------------------------------------------
  // 19. FOOTER INFORMATION
  // --------------------------------------------------------------------------
  footer: {
    copyrightText: 'All rights reserved.',
    quickLinks: [
      { label: 'About Us', href: '/about' },
      { label: 'Services', href: '/services' },
      { label: 'Gallery', href: '/gallery' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Beauty Journal', href: '/#blog' },
      { label: 'FAQ', href: '/#faq' },
    ],
  },

  // --------------------------------------------------------------------------
  // 20, 21, 23. SEO METADATA, KEYWORDS & SCHEMA.ORG DETAILS
  // --------------------------------------------------------------------------
  seo: {
    siteUrl: 'https://florahairbeautysalon.in',
    title: 'Flora Hair & Beauty Salon – Best Hair Salon & Beauty Parlour in Serampore',
    description:
      'Visit Flora Hair & Beauty Salon at Sweetyplaza Building, Serampore (4.8★, 446 reviews) for keratin treatment, hair straightening, hair spa, skincare, permanent makeup & bridal artistry.',
    keywords: [
      'Flora Hair & Beauty Salon',
      'best beauty parlour in Serampore',
      'Serampore best hair salon',
      'keratin treatment Serampore',
      'hair straightening Serampore',
      'bridal makeup Serampore',
      'permanent makeup Serampore',
      'Sweetyplaza Serampore salon',
    ],
    ogImage: '/assets/aistudio/image_25a0d9b4.png',
    twitterHandle: '@florahairbeautysalon',
    includeAggregateRating: true,
    aggregateRating: {
      ratingValue: '4.8',
      reviewCount: '446',
      bestRating: '5',
    },
    schema: {
      type: 'BeautySalon',
      priceRange: '₹₹',
      areaServed: 'Serampore, West Bengal',
      address: {
        streetAddress:
          '2nd Floor, Sweetyplaza building, Right Turn, 1, Rajendra Bag Rd, beside old 3 no.Busstand',
        addressLocality: 'Serampore',
        addressRegion: 'West Bengal',
        postalCode: '712201',
        addressCountry: 'IN',
      },
      openingHoursSpecification: [
        {
          dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '10:00',
          closes: '20:30',
        },
      ],
    },
  },
};
