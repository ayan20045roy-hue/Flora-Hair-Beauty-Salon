import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { getWhatsAppBookingUrl } from '../utils/whatsapp';
import SafeImage from './SafeImage';
import RevealSection from './RevealSection';

export default function Blog() {
  const blog = siteConfig?.blog || {};
  const articles = Array.isArray(blog.articles) ? blog.articles : [];
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    if (!selectedArticle) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedArticle(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedArticle]);

  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className="bg-[#05060D] py-16 sm:py-20 lg:py-24"
    >
      <RevealSection className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-10 sm:mb-12">
          <div className="lg:col-span-6">
            <h2
              id="blog-heading"
              className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] text-white leading-[1.12] max-w-md"
            >
              {blog.heading || 'More Than a Salon, An Experience'}
            </h2>
          </div>

          <div className="lg:col-span-6 space-y-4">
            {blog.subheading && (
              <p className="text-sm text-[#A7A7B0] leading-relaxed max-w-md">
                {blog.subheading}
              </p>
            )}
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center justify-center px-5 py-2 rounded-full text-xs font-semibold bg-white text-[#05060D] hover:bg-[#F28B19] transition-colors duration-200 min-h-[38px]"
            >
              {showAll ? blog.showLessLabel || 'Show Less' : blog.viewAllLabel || 'View All'}
            </button>
          </div>
        </div>

        {/* Inset-Image Blog Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((article) => (
            <article
              key={article.id}
              className="rounded-2xl border border-[#292A33] bg-[#101116] p-4 flex flex-col justify-between gap-4 hover:border-[#F28B19]/50 transition-colors duration-200"
            >
              <div className="space-y-4">
                <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#15161D]">
                  <SafeImage
                    src={article.image?.src}
                    alt={article.image?.alt || article.title}
                    width={article.image?.width || 680}
                    height={article.image?.height || 425}
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#F28B19] font-medium">{article.category}</span>
                    <time dateTime={article.date} className="text-[#A7A7B0]">
                      {article.date}
                    </time>
                  </div>

                  <h3 className="font-display text-base sm:text-lg font-bold text-white leading-snug">
                    {article.title}
                  </h3>

                  {showAll && (
                    <p className="text-xs text-[#A7A7B0] leading-relaxed animate-fade-in">
                      {article.excerpt}
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="inline-flex items-center justify-center px-4 py-1.5 rounded-full text-xs font-medium border border-[#292A33] bg-[#05060D] text-[#D1D1DA] hover:border-[#F28B19] hover:text-white transition-colors duration-200 min-h-[34px]"
                >
                  {blog.readMoreLabel || 'Read More'}
                </button>
              </div>
            </article>
          ))}
        </div>
      </RevealSection>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          onClick={() => setSelectedArticle(null)}
          className="fixed inset-0 z-50 bg-[#05060D]/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <article
            onClick={(event) => event.stopPropagation()}
            className="max-w-2xl w-full max-h-[88vh] overflow-y-auto rounded-2xl border border-[#292A33] bg-[#101116] animate-fade-in"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#101116]/95 backdrop-blur border-b border-[#292A33]">
              <div className="flex items-center gap-2 text-xs text-[#A7A7B0]">
                <span className="text-[#F28B19] font-medium">{selectedArticle.category}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={selectedArticle.date}>{selectedArticle.date}</time>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close article"
                className="w-9 h-9 rounded-full border border-[#292A33] bg-[#15161D] text-white flex items-center justify-center hover:border-[#F28B19] transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <h3
                id="article-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight"
              >
                {selectedArticle.title}
              </h3>

              <div className="aspect-[16/9] rounded-xl overflow-hidden border border-[#292A33]">
                <SafeImage
                  src={selectedArticle.image?.src}
                  alt={selectedArticle.image?.alt || selectedArticle.title}
                  width={selectedArticle.image?.width || 800}
                  height={selectedArticle.image?.height || 450}
                  loading="eager"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#D1D1DA] leading-relaxed">
                {Array.isArray(selectedArticle.content) &&
                  selectedArticle.content.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
              </div>

              <div className="pt-4 border-t border-[#292A33] flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#A7A7B0]">
                  Interested in a personalized {selectedArticle.category.toLowerCase()} consultation?
                </span>
                <a
                  href={getWhatsAppBookingUrl(selectedArticle.category)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs font-semibold bg-[#F28B19] text-[#05060D] hover:bg-[#FF9D33] transition-colors min-h-[40px]"
                >
                  Book on WhatsApp
                </a>
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
