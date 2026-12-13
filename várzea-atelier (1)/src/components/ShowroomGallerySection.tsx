import { motion, useReducedMotion } from 'motion/react';
import { Maximize2, MapPin } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem, STUDIO_INFO } from '../data/atelierData';

interface ShowroomGallerySectionProps {
  onOpenLightbox: (index: number) => void;
  onOpenShowroomVisit: () => void;
}

export function ShowroomGallerySection({
  onOpenLightbox,
  onOpenShowroomVisit,
}: ShowroomGallerySectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const featuredItems = GALLERY_ITEMS.slice(0, 2);
  const secondaryItems = GALLERY_ITEMS.slice(2);

  const renderCard = (item: GalleryItem, idx: number, isLarge: boolean) => (
    <motion.article
      key={item.id}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: Math.min(idx * 0.06, 0.2) }}
      className="group"
    >
      <button
        type="button"
        onClick={() => onOpenLightbox(idx)}
        aria-label={`Ampliar imagem: ${item.title}`}
        className="relative block w-full overflow-hidden bg-[#EFECE5] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B6B43]"
      >
        <img
          src={item.image}
          alt={item.imageAlt}
          loading="lazy"
          referrerPolicy="no-referrer"
          className={`w-full ${
            isLarge ? 'aspect-[16/10]' : 'aspect-[4/3]'
          } object-cover transition-transform duration-500 group-hover:scale-[1.03]`}
        />
        <span className="absolute top-3 right-3 w-9 h-9 bg-[#141210]/70 text-[#F7F5F0] flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200">
          <Maximize2 className="w-4 h-4" />
        </span>
      </button>

      <div className="pt-3.5">
        <p className="text-[11px] font-medium tracking-wider uppercase text-[#8B6B43]">
          {item.environment}
        </p>
        <h3 className="font-display text-xl sm:text-2xl font-medium text-[#1B1917] mt-0.5">
          {item.title}
        </h3>
        <p className="text-xs text-[#5A534A] mt-1 leading-relaxed">
          {item.materials}
        </p>
      </div>
    </motion.article>
  );

  return (
    <section
      id="showroom"
      className="scroll-mt-20 py-20 md:py-28 bg-[#F7F5F0] border-b border-[#E2DDD3]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#8B6B43] mb-3">
              Portfólio &amp; Showroom
            </p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-normal text-[#1B1917] [text-wrap:balance]">
              Ambientes, oficinas e estudos de matéria
            </h2>
          </div>

          <p className="text-sm text-[#5A534A] max-w-md">
            Clique em qualquer fotografia para ampliar os detalhes de escala,
            acabamento e iluminação natural.
          </p>
        </div>

        {/* 2 Featured large horizontal compositions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          {featuredItems.map((item, i) => renderCard(item, i, true))}
        </div>

        {/* 4 Secondary architectural details & projects */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {secondaryItems.map((item, i) => renderCard(item, i + 2, false))}
        </div>

        {/* Showroom Visit Bar */}
        <div className="mt-14 bg-[#EFECE5] border border-[#E2DDD3] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-3.5">
            <MapPin className="w-5 h-5 text-[#8B6B43] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display text-2xl font-medium text-[#1B1917]">
                Visite nosso Showroom nos {STUDIO_INFO.neighborhood}
              </h3>
              <p className="text-sm text-[#5A534A] mt-1">
                {STUDIO_INFO.address} · {STUDIO_INFO.city} — {STUDIO_INFO.hours}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenShowroomVisit}
            className="min-h-[44px] px-6 py-3 bg-[#1B1917] text-[#F7F5F0] text-xs font-semibold tracking-wider uppercase hover:bg-[#8B6B43] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B6B43]"
          >
            Agendar Horário Privativo
          </button>
        </div>
      </div>
    </section>
  );
}
