import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPhoto } from '../data/outreach';

interface LightboxModalProps {
  photos: GalleryPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (idx: number) => void;
}

export function LightboxModal({
  photos,
  currentIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  useEffect(() => {
    if (currentIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((currentIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onChangeIndex((currentIndex - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [currentIndex, photos.length, onClose, onChangeIndex]);

  if (currentIndex === null || !photos[currentIndex]) return null;

  const photo = photos[currentIndex];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0C1912]/95 flex flex-col items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={photo.caption}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full flex items-center justify-between text-white/90 pb-3">
          <div className="text-xs sm:text-sm font-medium text-[#C7D7CC]">
            <span>{photo.category}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span className="tabular-nums">
              {currentIndex + 1} / {photos.length}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close full-screen photo"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative w-full max-h-[75vh] flex items-center justify-center bg-black/40 rounded-xl overflow-hidden border border-white/10">
          <img
            src={photo.src}
            alt={photo.caption}
            referrerPolicy="no-referrer"
            className="max-h-[72vh] w-auto max-w-full object-contain"
          />

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onChangeIndex((currentIndex - 1 + photos.length) % photos.length)}
                aria-label="Previous photograph"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((currentIndex + 1) % photos.length)}
                aria-label="Next photograph"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        <p className="mt-4 text-center text-sm sm:text-base text-white max-w-2xl leading-relaxed">
          {photo.caption}
        </p>
      </div>
    </div>
  );
}
