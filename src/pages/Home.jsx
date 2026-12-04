import { lazy, Suspense } from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';

const Gallery = lazy(() => import('../components/Gallery'));
const Pricing = lazy(() => import('../components/Pricing'));
const Blog = lazy(() => import('../components/Blog'));
const Testimonials = lazy(() => import('../components/Testimonials'));
const FAQ = lazy(() => import('../components/FAQ'));
const Contact = lazy(() => import('../components/Contact'));

function SectionFallback() {
  return (
    <div
      aria-hidden="true"
      className="py-16 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div className="h-40 rounded-2xl border border-[#292A33] bg-[#101116]" />
    </div>
  );
}

export default function Home({ onNavigate }) {
  return (
    <main id="main-content">
      <Hero onNavigate={onNavigate} />
      <About />
      <Services />
      <WhyChooseUs />

      <Suspense fallback={<SectionFallback />}>
        <Gallery />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <Pricing />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <Blog />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <Testimonials />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <FAQ />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <Contact />
      </Suspense>
    </main>
  );
}
