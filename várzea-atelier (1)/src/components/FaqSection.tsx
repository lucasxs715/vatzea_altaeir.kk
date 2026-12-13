import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { FAQ_ITEMS } from '../data/atelierData';
import { buildWhatsAppUrl } from '../utils/catalog';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);
  const shouldReduceMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const whatsappHelpUrl = buildWhatsAppUrl(
    'Olá, equipe Várzea Atelier! Tenho uma dúvida sobre medidas personalizadas e prazos de entrega.'
  );

  return (
    <section id="duvidas" className="scroll-mt-20 py-20 md:py-28 bg-[#F7F5F0]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#8B6B43] mb-3">
              Perguntas Frequentes
            </p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-normal text-[#1B1917] [text-wrap:balance] mb-4">
              Dúvidas sobre prazos, medidas e materiais
            </h2>
            <p className="text-sm leading-relaxed text-[#5A534A] mb-7 max-w-md">
              Reunimos as perguntas mais comuns de clientes e escritórios de arquitetura.
              Se preferir atendimento direto com um consultor técnico, fale conosco pelo
              WhatsApp.
            </p>
            <a
              href={whatsappHelpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 min-h-[44px] px-5 py-2.5 border border-[#1B1917] text-xs font-semibold tracking-wider uppercase text-[#1B1917] hover:bg-[#1B1917] hover:text-[#F7F5F0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B6B43]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Tirar Dúvida no WhatsApp</span>
            </a>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#E2DDD3] border-y border-[#E2DDD3]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(item.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B6B43]"
                  >
                    <span className="font-display text-xl sm:text-2xl font-medium text-[#1B1917]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#8B6B43] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 text-sm sm:text-[15px] leading-relaxed text-[#5A534A] max-w-[65ch]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
