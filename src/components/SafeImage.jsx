import { useState } from 'react';
import { ImageOff } from 'lucide-react';

/**
 * Resilient image component that enforces explicit dimensions (preventing CLS),
 * descriptive alt text, and a styled fallback if an image fails to load.
 */
export default function SafeImage({
  src,
  alt,
  width,
  height,
  className = '',
  loading = 'lazy',
  fetchPriority,
  decoding = 'async',
}) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt || 'Salon studio visual'}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#15161D] to-[#05060D] text-[#A7A7B0] p-4 text-center ${className}`}
      >
        <ImageOff className="w-6 h-6 text-[#F28B19] mb-2" aria-hidden="true" />
        <span className="text-xs leading-snug max-w-[18ch]">{alt || 'Studio Image'}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt || ''}
      width={width}
      height={height}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
