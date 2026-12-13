import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/catalog';

export function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    'Olá, equipe Várzea Atelier! Gostaria de solicitar atendimento pelo WhatsApp.'
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Várzea Atelier no WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 h-11 sm:h-12 px-4 sm:px-5 bg-[#1B1917] text-[#F7F5F0] border border-[#F7F5F0]/20 shadow-lg hover:bg-[#8B6B43] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B6B43]"
    >
      <MessageCircle className="w-4 h-4 shrink-0" />
      <span className="text-xs font-semibold tracking-wider uppercase whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
