import { ArrowRight, MessageCircle } from 'lucide-react';
import { STUDIO_INFO } from '../data/atelierData';
import { buildWhatsAppUrl } from '../utils/catalog';

interface FinalCtaSectionProps {
  onOpenBriefDrawer: () => void;
}

export function FinalCtaSection({ onOpenBriefDrawer }: FinalCtaSectionProps) {
  const directWhatsAppUrl = buildWhatsAppUrl(
    'Olá, equipe Várzea Atelier! Gostaria de conversar sobre um projeto de mobiliário ou marcenaria sob medida.'
  );

  return (
    <section
      id="contato"
      className="relative py-24 md:py-32 bg-[#141210] text-[#F7F5F0] overflow-hidden"
    >
      <img
        src="/assets/aistudio/10-cta-final_870bf27f.jpg"
        alt="Console Viga em nogueira escura iluminado por luz indireta em parede mineral"
        loading="lazy"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#141210]/92 via-[#141210]/78 to-[#141210]/55"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C9A97E] mb-3">
            Atendimento Consultivo
          </p>
          <h2 className="font-display text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.06] font-normal text-[#F7F5F0] [text-wrap:balance] mb-5">
            Traga seu projeto para a bancada do atelier.
          </h2>
          <p className="text-base leading-relaxed text-[#E2DDD3]/90 mb-8 max-w-xl">
            Envie sua planta, medidas aproximadas ou selecione peças da coleção para
            receber uma proposta detalhada com amostras de madeira e pedra.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenBriefDrawer}
              className="inline-flex items-center justify-center gap-2.5 min-h-[46px] px-7 py-3 bg-[#F7F5F0] text-[#1B1917] text-xs font-semibold tracking-wider uppercase hover:bg-[#8B6B43] hover:text-[#F7F5F0] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F5F0]"
            >
              <span>Enviar Briefing de Projeto</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 min-h-[46px] px-6 py-3 border border-[#F7F5F0]/40 text-[#F7F5F0] text-xs font-semibold tracking-wider uppercase hover:border-[#F7F5F0] hover:bg-[#141210]/50 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F5F0]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Falar via WhatsApp ({STUDIO_INFO.whatsappDisplay})</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
