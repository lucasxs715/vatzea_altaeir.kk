import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Plus } from 'lucide-react';
import {
  CATEGORY_FILTERS,
  FurniturePiece,
  ProductCategory,
  STUDIO_SERVICES,
} from '../data/atelierData';

interface CatalogSectionProps {
  activeCategory: ProductCategory;
  onSelectCategory: (category: ProductCategory) => void;
  pieces: FurniturePiece[];
  onInspectPiece: (piece: FurniturePiece) => void;
  onQuickAddPiece: (piece: FurniturePiece) => void;
  onRequestService: (serviceTitle: string) => void;
}

export function CatalogSection({
  activeCategory,
  onSelectCategory,
  pieces,
  onInspectPiece,
  onQuickAddPiece,
  onRequestService,
}: CatalogSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="colecao" className="scroll-mt-20 py-20 md:py-28 bg-[#F7F5F0]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Header + Filter bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#8B6B43] mb-3">
              Coleção Permanente
            </p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-normal text-[#1B1917] [text-wrap:balance]">
              Peças autorais sob encomenda
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filtrar peças por categoria"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#EFECE5] border border-[#E2DDD3] self-start md:self-auto"
          >
            {CATEGORY_FILTERS.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B6B43] ${
                    isActive
                      ? 'bg-[#FFFFFF] text-[#1B1917] shadow-xs'
                      : 'text-[#5A534A] hover:text-[#1B1917]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div
          data-testid="catalog-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {pieces.map((piece, index) => (
            <motion.article
              key={piece.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: Math.min(index * 0.05, 0.2),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group bg-[#FFFFFF] border border-[#E2DDD3] flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onInspectPiece(piece)}
                  aria-label={`Ver detalhes de ${piece.name}`}
                  className="block w-full text-left bg-[#EFECE5] overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8B6B43]"
                >
                  <img
                    src={piece.image}
                    alt={piece.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-[11px] font-medium tracking-wider uppercase text-[#5A534A] mb-2">
                    <span>{piece.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{piece.dimensions}</span>
                  </div>

                  <h3 className="font-display text-2xl font-medium text-[#1B1917] mb-2">
                    {piece.name}
                  </h3>

                  <p className="text-sm leading-relaxed text-[#5A534A] mb-3">
                    {piece.shortDescription}
                  </p>

                  <p className="text-xs leading-relaxed text-[#1B1917]/80 pt-3 border-t border-[#E2DDD3]/70">
                    {piece.benefit}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onInspectPiece(piece)}
                  className="min-h-[40px] px-4 py-2 border border-[#E2DDD3] text-xs font-semibold text-[#1B1917] hover:border-[#1B1917] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B6B43]"
                >
                  Acabamentos
                </button>

                <button
                  type="button"
                  onClick={() => onQuickAddPiece(piece)}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 bg-[#1B1917] text-[#F7F5F0] text-xs font-semibold hover:bg-[#8B6B43] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B6B43]"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Incluir no Orçamento</span>
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Services Band */}
        <div className="mt-24 pt-16 border-t border-[#E2DDD3]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#8B6B43] mb-2">
                Serviços Especializados
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.1] font-normal text-[#1B1917]">
                Da peça solta à marcenaria completa
              </h2>
            </div>
            <p className="text-sm text-[#5A534A] max-w-md">
              Acompanhamos clientes residenciais e escritórios de arquitetura em todas as
              etapas de especificação, desenho técnico e montagem.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {STUDIO_SERVICES.map((service) => (
              <div
                key={service.index}
                className="bg-[#EFECE5]/65 border border-[#E2DDD3] p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-semibold tracking-widest text-[#8B6B43] tabular-nums">
                    {service.index}.
                  </span>
                  <h3 className="font-display text-2xl font-medium text-[#1B1917] mt-2 mb-1">
                    {service.title}
                  </h3>
                  <p className="text-xs font-medium text-[#5A534A] mb-4">
                    {service.subtitle}
                  </p>
                  <p className="text-sm leading-relaxed text-[#5A534A] mb-5">
                    {service.description}
                  </p>

                  <ul className="space-y-2 text-xs text-[#1B1917]/85 border-t border-[#E2DDD3] pt-4">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span aria-hidden="true" className="text-[#8B6B43] mt-0.5">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-2">
                  <button
                    type="button"
                    onClick={() => onRequestService(service.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#1B1917] hover:text-[#8B6B43] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B6B43]"
                  >
                    <span>Solicitar orçamento</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
