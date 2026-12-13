import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryItem } from '../data/atelierData';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, items.length, onClose, onNavigate]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const item = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 bg-[#141210]/95 text-[#F7F5F0] flex flex-col justify-between p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between max-w-6xl w-full mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-xs font-medium tracking-widest uppercase text-[#C9A97E] tabular-nums">
          {activeIndex + 1} / {items.length} · {item.environment}
        </p>

        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar visualização ampliada"
          className="w-11 h-11 border border-[#F7F5F0]/25 flex items-center justify-center text-[#F7F5F0] hover:bg-[#F7F5F0] hover:text-[#141210] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F5F0]"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div
        className="max-w-5xl w-full mx-auto my-4 flex items-center gap-3 sm:gap-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
          aria-label="Imagem anterior"
          className="w-11 h-11 shrink-0 border border-[#F7F5F0]/25 flex items-center justify-center hover:bg-[#F7F5F0] hover:text-[#141210] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F5F0]"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex-1 overflow-hidden bg-[#1B1917] max-h-[68vh] flex items-center justify-center">
          <img
            src={item.image}
            alt={item.imageAlt}
            referrerPolicy="no-referrer"
            className="max-h-[68vh] w-auto object-contain"
          />
        </div>

        <button
          type="button"
          onClick={() => onNavigate((activeIndex + 1) % items.length)}
          aria-label="Próxima imagem"
          className="w-11 h-11 shrink-0 border border-[#F7F5F0]/25 flex items-center justify-center hover:bg-[#F7F5F0] hover:text-[#141210] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F5F0]"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div
        className="max-w-3xl w-full mx-auto text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 id="lightbox-title" className="font-display text-2xl sm:text-3xl font-normal">
          {item.title}
        </h3>
        <p className="text-xs sm:text-sm text-[#E2DDD3]/80 mt-1.5 leading-relaxed">
          {item.description}
        </p>
      </div>
    </div>
  );
}
