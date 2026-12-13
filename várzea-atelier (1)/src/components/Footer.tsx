import { Instagram, MapPin, MessageCircle } from 'lucide-react';
import { STUDIO_INFO } from '../data/atelierData';
import { buildWhatsAppUrl } from '../utils/catalog';

export function Footer() {
  const footerWhatsAppUrl = buildWhatsAppUrl(
    'Olá! Visitei o site da Várzea Atelier e gostaria de mais informações.'
  );

  return (
    <footer className="bg-[#141210] text-[#E2DDD3] border-t border-[#F7F5F0]/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#F7F5F0]/12">
          <div className="lg:col-span-4">
            <a
              href="#inicio"
              className="font-display text-3xl font-medium text-[#F7F5F0] tracking-tight"
            >
              {STUDIO_INFO.brandName}
            </a>
            <p className="text-sm leading-relaxed text-[#E2DDD3]/75 mt-3 max-w-sm">
              Marcenaria arquitetônica e mobiliário autoral em madeira maciça, travertino
              romano e latão escovado. Produção sob encomenda em São Paulo.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-widest uppercase text-[#C9A97E] mb-4">
              Navegação
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#colecao" className="hover:text-[#F7F5F0] transition-colors">
                  Coleção
                </a>
              </li>
              <li>
                <a href="#atelier" className="hover:text-[#F7F5F0] transition-colors">
                  O Atelier
                </a>
              </li>
              <li>
                <a href="#diferenciais" className="hover:text-[#F7F5F0] transition-colors">
                  Diferenciais
                </a>
              </li>
              <li>
                <a href="#showroom" className="hover:text-[#F7F5F0] transition-colors">
                  Showroom
                </a>
              </li>
              <li>
                <a href="#duvidas" className="hover:text-[#F7F5F0] transition-colors">
                  Dúvidas
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-widest uppercase text-[#C9A97E] mb-4">
              Showroom
            </h3>
            <div className="space-y-2 text-sm text-[#E2DDD3]/80">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C9A97E] shrink-0 mt-0.5" />
                <span>
                  {STUDIO_INFO.address}
                  <br />
                  {STUDIO_INFO.neighborhood}, {STUDIO_INFO.city}
                </span>
              </p>
              <p className="text-xs text-[#E2DDD3]/65 pl-6">{STUDIO_INFO.hours}</p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-widest uppercase text-[#C9A97E] mb-4">
              Contato Direto
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={footerWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#F7F5F0] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#C9A97E]" />
                  <span>WhatsApp {STUDIO_INFO.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={STUDIO_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#F7F5F0] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#C9A97E]" />
                  <span>{STUDIO_INFO.instagramHandle}</span>
                </a>
              </li>
              <li className="text-xs text-[#E2DDD3]/70">{STUDIO_INFO.email}</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#E2DDD3]/55">
          <p>© {new Date().getFullYear()} Várzea Atelier. Todos os direitos reservados.</p>
          <p>Projeto conceitual com dados e endereços demonstrativos para portfólio.</p>
        </div>
      </div>
    </footer>
  );
}
