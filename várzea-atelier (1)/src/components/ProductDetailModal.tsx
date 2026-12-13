import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { MessageCircle, Plus, X } from 'lucide-react';
import { FurniturePiece } from '../data/atelierData';
import { buildWhatsAppUrl } from '../utils/catalog';

interface ProductDetailModalProps {
  piece: FurniturePiece | null;
  onClose: () => void;
  onAddToSelection: (piece: FurniturePiece, finishId: string, customNotes: string) => void;
}

export function ProductDetailModal({
  piece,
  onClose,
  onAddToSelection,
}: ProductDetailModalProps) {
  const [selectedFinishId, setSelectedFinishId] = useState<string>('');
  const [customNotes, setCustomNotes] = useState('');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (piece) {
      setSelectedFinishId(piece.finishes[0]?.id ?? '');
      setCustomNotes('');
    }
  }, [piece]);

  useEffect(() => {
    if (!piece) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [piece, onClose]);

  const activeFinish = piece
    ? piece.finishes.find((f) => f.id === selectedFinishId) ?? piece.finishes[0]
    : null;

  const pieceWhatsAppUrl =
    piece && activeFinish
      ? buildWhatsAppUrl(
          `Olá, equipe Várzea Atelier! Gostaria de receber orçamento e ficha técnica da peça "${piece.name}" no acabamento "${activeFinish.name}" (${piece.dimensions}).${
            customNotes.trim() ? ` Observação de medida: ${customNotes.trim()}` : ''
          }`
        )
      : '#';

  return (
    <AnimatePresence>
      {piece && activeFinish && (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#141210]/78"
        onClick={onClose}
      >
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#F7F5F0] border border-[#E2DDD3] text-[#1B1917] shadow-2xl grid grid-cols-1 md:grid-cols-12"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes da peça"
            className="absolute top-3 right-3 z-10 w-10 h-10 bg-[#F7F5F0]/90 border border-[#E2DDD3] text-[#1B1917] flex items-center justify-center hover:bg-[#1B1917] hover:text-[#F7F5F0] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B6B43]"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="md:col-span-6 bg-[#EFECE5]">
            <img
              src={piece.image}
              alt={piece.imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full min-h-[280px] object-cover"
            />
          </div>

          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-medium tracking-wider uppercase text-[#8B6B43] mb-2">
                <span>{piece.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Prazo: {piece.leadTime}</span>
              </div>

              <h3
                id="product-modal-title"
                className="font-display text-3xl sm:text-4xl font-normal text-[#1B1917] mb-3"
              >
                {piece.name}
              </h3>

              <p className="text-sm leading-relaxed text-[#5A534A] mb-4">
                {piece.editorialNotes}
              </p>

              <div className="py-3 border-y border-[#E2DDD3] text-xs text-[#1B1917] flex flex-wrap justify-between gap-2 mb-5">
                <span className="text-[#5A534A]">Dimensões padrão</span>
                <span className="font-semibold tabular-nums">{piece.dimensions}</span>
              </div>

              {/* Finish selector */}
              <div className="mb-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1B1917] mb-2.5">
                  Acabamento: <span className="font-normal text-[#5A534A]">{activeFinish.name}</span>
                </p>

                <div className="flex flex-wrap gap-2">
                  {piece.finishes.map((finish) => {
                    const selected = finish.id === activeFinish.id;
                    return (
                      <button
                        key={finish.id}
                        type="button"
                        onClick={() => setSelectedFinishId(finish.id)}
                        aria-pressed={selected}
                        className={`inline-flex items-center gap-2 min-h-[38px] px-3 py-1.5 border text-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B6B43] ${
                          selected
                            ? 'border-[#1B1917] bg-[#FFFFFF] text-[#1B1917] font-semibold'
                            : 'border-[#E2DDD3] bg-[#EFECE5]/50 text-[#5A534A] hover:border-[#8B6B43]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: finish.swatchHex }}
                        />
                        <span>{finish.name}</span>
                      </button>
                    );
                  })}
                </div>

                <p className="text-xs text-[#5A534A] mt-2 leading-relaxed">
                  {activeFinish.description}
                </p>
              </div>

              {/* Optional custom dimension note */}
              <div className="mb-6">
                <label
                  htmlFor="piece-custom-notes"
                  className="block text-xs font-medium text-[#1B1917] mb-1.5"
                >
                  Medidas especiais ou observação (opcional)
                </label>
                <input
                  id="piece-custom-notes"
                  type="text"
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  placeholder="Ex.: Comprimento de 280 cm para 10 lugares"
                  className="w-full min-h-[40px] px-3 py-2 bg-[#FFFFFF] border border-[#E2DDD3] text-xs text-[#1B1917] placeholder:text-[#5A534A]/60 focus:outline-none focus:border-[#1B1917]"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  onAddToSelection(piece, activeFinish.id, customNotes);
                  onClose();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 bg-[#1B1917] text-[#F7F5F0] text-xs font-semibold tracking-wider uppercase hover:bg-[#8B6B43] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>Incluir no Orçamento</span>
              </button>

              <a
                href={pieceWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-3 border border-[#1B1917] text-xs font-semibold tracking-wider uppercase text-[#1B1917] hover:bg-[#EFECE5] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
      )}
    </AnimatePresence>
  );
}
