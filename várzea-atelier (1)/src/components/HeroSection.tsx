import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, Calendar } from 'lucide-react';

interface HeroSectionProps {
  onOpenShowroomVisit: () => void;
}

export function HeroSection({ onOpenShowroomVisit }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative min-h-[640px] h-[92vh] max-h-[960px] w-full overflow-hidden bg-[#141210] text-[#F7F5F0] flex flex-col justify-end"
    >
      {/* Background photographic composition with measured parallax */}
      <motion.div
        style={shouldReduceMotion ? undefined : { scale: imageScale, y: imageY }}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src="/assets/aistudio/01-hero-principal_a5772156.jpg"
          alt="Sala de jantar arquitetônica com mesa em nogueira maciça sobre colunas cilíndricas de travertino romano"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Measured contrast scrims for WCAG AA legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#141210]/92 via-[#141210]/45 to-[#141210]/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#141210]/70 via-[#141210]/25 to-transparent"
      />

      {/* Main editorial content */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 sm:px-8 pb-16 sm:pb-12 pt-28">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="text-xs sm:text-[13px] font-medium tracking-[0.18em] uppercase text-[#E2DDD3] mb-4">
            São Paulo · Marcenaria Arquitetônica
          </p>

          <h1 className="font-display text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1.03] font-normal tracking-tight text-[#F7F5F0] [text-wrap:balance] mb-5">
            Madeira maciça esculpida com rigor arquitetônico.
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-[#E2DDD3]/95 max-w-2xl mb-8">
            Peças autorais e marcenaria integrada produzidas sob encomenda em nogueira
            certificada, travertino romano e latão escovado.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#colecao"
              className="inline-flex items-center justify-center gap-2.5 min-h-[46px] px-7 py-3 bg-[#F7F5F0] text-[#1B1917] text-xs font-semibold tracking-wider uppercase hover:bg-[#8B6B43] hover:text-[#F7F5F0] transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F5F0]"
            >
              <span>Explorar Coleção</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={onOpenShowroomVisit}
              className="inline-flex items-center justify-center gap-2.5 min-h-[46px] px-6 py-3 border border-[#F7F5F0]/40 bg-[#141210]/35 backdrop-blur-sm text-[#F7F5F0] text-xs font-semibold tracking-wider uppercase hover:border-[#F7F5F0] hover:bg-[#141210]/60 transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F5F0]"
            >
              <Calendar className="w-4 h-4" />
              <span>Agendar Visita ao Showroom</span>
            </button>
          </div>
        </motion.div>

        {/* Quiet provenance strip anchored at bottom edge */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-10 md:mt-14 pt-5 border-t border-[#F7F5F0]/18 flex flex-wrap items-center justify-between gap-y-2 gap-x-6 text-xs text-[#E2DDD3]/85"
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>Produção sob encomenda nos Jardins</span>
            <span aria-hidden="true">·</span>
            <span>Nogueira, Freijó &amp; Travertino Romano</span>
            <span aria-hidden="true">·</span>
            <span>Atendimento a residências e escritórios de arquitetura</span>
          </div>
          <span className="text-[#E2DDD3]/70">Entrega técnica em todo o Brasil</span>
        </motion.div>
      </div>
    </section>
  );
}
