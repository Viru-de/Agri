import { useState } from 'react';
import { Sprout } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  cropBanner?: boolean;
  priority?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  aspectClass = '',
  cropBanner = false,
  priority = false,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#E6DFD2] via-[#F4F0E8] to-[#DCE6DC] text-[#143B27] p-6 text-center ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sprout className="w-8 h-8 mb-2 opacity-60" strokeWidth={1.5} />
        <span className="text-xs font-medium text-[#44403C] line-clamp-2 max-w-[22ch]">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#ECE7DD] ${aspectClass}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover transition-transform duration-500 ${
          cropBanner ? 'scale-[1.06]' : ''
        } ${className}`}
      />
    </div>
  );
}
