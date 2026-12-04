import PageBanner from '../components/PageBanner';
import Gallery from '../components/Gallery';
import Contact from '../components/Contact';
import { siteConfig } from '../data/siteConfig';

export default function GalleryPage({ onNavigate }) {
  return (
    <main id="main-content">
      <PageBanner
        pageLabel="Gallery"
        title="Studio"
        accentWord="Portfolio"
        description={siteConfig?.gallery?.description}
        onNavigate={onNavigate}
        serviceContext="Gallery Look Inquiry"
      />
      <Gallery defaultExpanded />
      <Contact />
    </main>
  );
}
