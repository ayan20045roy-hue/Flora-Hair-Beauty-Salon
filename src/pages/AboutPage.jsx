import PageBanner from '../components/PageBanner';
import About from '../components/About';
import WhyChooseUs from '../components/WhyChooseUs';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';
import { siteConfig } from '../data/siteConfig';

export default function AboutPage({ onNavigate }) {
  return (
    <main id="main-content">
      <PageBanner
        pageLabel="About Us"
        title="Inside"
        accentWord={siteConfig?.brand?.name || 'Veloura'}
        description={siteConfig?.brand?.shortDescription}
        onNavigate={onNavigate}
        serviceContext="Studio Consultation"
      />
      <About defaultExpanded />
      <WhyChooseUs />
      <Testimonials />
      <Contact />
    </main>
  );
}
