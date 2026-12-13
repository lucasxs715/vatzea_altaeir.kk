import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface AboutAtelierSectionProps {
  onOpenBriefDrawer: () => void;
}

export function AboutAtelierSection({ onOpenBriefDrawer }: AboutAtelierSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="atelier" className="scroll-mt-20 py-20 md:py-28 bg-[#F7F5F0] border-b border-[#E2DDD3]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left editorial column */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#8B6B43] mb-3">
              O Atelier
            </p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-normal text-[#1B1917] [text-wrap:balance] mb-6">
              Entre a prancheta do arquiteto e a mão do marceneiro.
            </h2>

            <div className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[#5A534A] max-w-[60ch]">
              <p>
                A Várzea Atelier nasceu com o propósito de resgatar o tempo da madeira
                maciça na arquitetura contemporânea brasileira. Cada peça parte de
                pranchas rigorosamente secas em estufa e desenhadas para permanecer na
                família por gerações.
              </p>
              <p>
                Em nossa oficina em São Paulo, combinamos usinagem de precisão com
                entalhe manual, respeitando o desenho natural dos veios e unindo madeira,
                travertino bruto e latão escovado sem ferragens aparentes.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-[#E2DDD3] grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="font-display text-2xl font-medium text-[#1B1917] tabular-nums">
                  100% Maciço
                </p>
                <p className="text-xs text-[#5A534A] mt-1 leading-relaxed">
                  Nogueira, freijó e imbuia com manejo florestal rastreado.
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-medium text-[#1B1917] tabular-nums">
                  35–55 Dias
                </p>
                <p className="text-xs text-[#5A534A] mt-1 leading-relaxed">
                  Prazo útil de execução artesanal após aprovação executiva.
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-medium text-[#1B1917] tabular-nums">
                  Sob Medida
                </p>
                <p className="text-xs text-[#5A534A] mt-1 leading-relaxed">
                  Ajuste fino de dimensões para cada planta residencial.
                </p>
              </div>
            </div>

            <div className="mt-9">
              <button
                type="button"
                onClick={onOpenBriefDrawer}
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#1B1917] border-b border-[#1B1917] pb-1 hover:text-[#8B6B43] hover:border-[#8B6B43] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B6B43]"
              >
                <span>Conversar sobre um projeto exclusivo</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>

          {/* Right visual composition */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="grid grid-cols-12 gap-4 items-end">
              <div className="col-span-8 bg-[#EFECE5] overflow-hidden">
                <img
                  src="/assets/aistudio/02-apresentacao-empresa_431c1a77.jpg"
                  alt="Mestre marceneiro analisando amostra de nogueira maciça sobre desenho técnico"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[3/4] object-cover"
                />
              </div>
              <div className="col-span-4 space-y-3">
                <div className="bg-[#EFECE5] overflow-hidden">
                  <img
                    src="/assets/aistudio/08-detalhe-marcenaria_15b7287a.jpg"
                    alt="Detalhe de encaixe rabo de andorinha em nogueira com travertino e filete de latão"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[3/4] object-cover"
                  />
                </div>
                <p className="text-[11px] leading-relaxed text-[#5A534A]">
                  Encaixe rabo de andorinha em nogueira maciça com filete de latão e
                  travertino romano bruto.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
