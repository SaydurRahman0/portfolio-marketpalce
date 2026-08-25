import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

interface ScreenshotGalleryProps {
  thumbnail: string;
  screenshots: string[];
  title: string;
}

export const ScreenshotGallery: React.FC<ScreenshotGalleryProps> = ({
  thumbnail,
  screenshots,
  title,
}) => {
  const allImages = [thumbnail, ...(screenshots || [])].filter(Boolean);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const activeImage = allImages[selectedIndex] || thumbnail;

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setSelectedIndex(prev => (prev === 0 ? allImages.length - 1 : prev - 1));
  };

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setSelectedIndex(prev => (prev === allImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="space-y-3">
      {/* Main Preview Container */}
      <div
        className="relative h-[280px] sm:h-[400px] lg:h-[460px] w-full rounded-xl overflow-hidden bg-[#050505] border border-white/10 shadow-2xl group cursor-pointer"
        onClick={() => setIsLightboxOpen(true)}
      >
        <img
          src={activeImage}
          alt={`${title} preview ${selectedIndex + 1}`}
          className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

        {/* Fullscreen icon */}
        <button
          type="button"
          onClick={() => setIsLightboxOpen(true)}
          className="absolute top-3 right-3 p-2 bg-[#0A0A0A]/80 hover:bg-[#111111] text-gray-300 hover:text-white rounded-lg backdrop-blur-md border border-white/10 transition-all opacity-0 group-hover:opacity-100 shadow-lg cursor-pointer"
          title="Open Fullscreen"
        >
          <Maximize2 className="w-4 h-4" />
        </button>

        {/* Prev / Next Arrows */}
        {allImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#0A0A0A]/80 hover:bg-blue-600 text-white backdrop-blur-md border border-white/10 transition-all opacity-0 group-hover:opacity-100 shadow-lg cursor-pointer"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#0A0A0A]/80 hover:bg-blue-600 text-white backdrop-blur-md border border-white/10 transition-all opacity-0 group-hover:opacity-100 shadow-lg cursor-pointer"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Counter Pill */}
        <div className="absolute bottom-3 left-3 px-2.5 py-1 bg-[#0A0A0A]/90 backdrop-blur-md border border-white/10 rounded text-xs font-semibold text-gray-300">
          {selectedIndex + 1} / {allImages.length}
        </div>
      </div>

      {/* Thumbnails row */}
      {allImages.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {allImages.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`relative h-16 w-24 rounded-lg overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                selectedIndex === idx
                  ? 'border-blue-500 ring-2 ring-blue-500/20 scale-102'
                  : 'border-white/10 opacity-60 hover:opacity-100'
              }`}
            >
              <img src={img} alt="thumb" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setIsLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-6 right-6 p-2 bg-[#111111] text-gray-300 hover:text-white rounded-full border border-white/10 cursor-pointer z-50"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>

          <div
            className="relative max-w-5xl max-h-[90vh] w-full flex items-center justify-center"
            onClick={e => e.stopPropagation()}
          >
            <img
              src={activeImage}
              alt={title}
              className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl border border-white/10"
            />

            {allImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  className="absolute left-2 top-1/2 -translate-y-1/2 p-3 rounded-full bg-[#111111]/90 hover:bg-blue-600 text-white border border-white/10 cursor-pointer shadow-xl"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-3 rounded-full bg-[#111111]/90 hover:bg-blue-600 text-white border border-white/10 cursor-pointer shadow-xl"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
