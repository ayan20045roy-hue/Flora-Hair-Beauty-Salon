import PageBanner from '../components/PageBanner';
import Pricing from '../components/Pricing';
import WhyChooseUs from '../components/WhyChooseUs';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import { siteConfig } from '../data/siteConfig';

export default function PricingPage({ onNavigate }) {
  return (
    <main id="main-content">
      <PageBanner
        pageLabel="Pricing"
        title="Transparent"
        accentWord="Menu"
        description={siteConfig?.pricing?.subheading}
        onNavigate={onNavigate}
        serviceContext="Pricing & Packages"
      />
      <Pricing />
      <WhyChooseUs />
      <FAQ />
      <Contact />
    </main>
  );
}
