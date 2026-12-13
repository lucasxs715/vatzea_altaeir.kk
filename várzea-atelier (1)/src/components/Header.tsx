import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { STUDIO_INFO } from '../data/atelierData';

interface HeaderProps {
  selectedCount: number;
  onOpenBriefDrawer: () => void;
}

const NAV_LINKS = [
  { href: '#colecao', label: 'Coleção' },
  { href: '#atelier', label: 'O Atelier' },
  { href: '#diferenciais', label: 'Diferenciais' },
  { href: '#showroom', label: 'Showroom' },
  { href: '#duvidas', label: 'Dúvidas' },
];

export function Header({ selectedCount, onOpenBriefDrawer }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const ctaLabel =
    selectedCount > 0 ? `Orçamento (${selectedCount})` : 'Solicitar Projeto';

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#E2DDD3] text-[#1B1917]'
            : 'bg-gradient-to-b from-[#141210]/70 to-transparent text-[#F7F5F0]'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#inicio"
            className="font-display text-2xl md:text-[26px] font-medium tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B6B43] rounded-sm"
          >
            {STUDIO_INFO.brandName}
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap shrink-0 py-1 border-b border-transparent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B6B43] rounded-sm ${
                  scrolled
                    ? 'text-[#5A534A] hover:text-[#1B1917] hover:border-[#8B6B43]'
                    : 'text-[#F7F5F0]/85 hover:text-[#FFFFFF] hover:border-[#F7F5F0]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary CTA (+ mobile menu button on < md) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenBriefDrawer}
              className={`hidden sm:inline-flex items-center justify-center min-h-[40px] px-5 py-2 text-xs font-semibold tracking-wide uppercase transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B6B43] ${
                scrolled
                  ? 'bg-[#1B1917] text-[#F7F5F0] hover:bg-[#8B6B43]'
                  : 'bg-[#F7F5F0] text-[#1B1917] hover:bg-[#EFECE5]'
              }`}
            >
              <span className="tabular-nums">{ctaLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B6B43]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-16 z-30 md:hidden bg-[#F7F5F0] border-b border-[#E2DDD3] text-[#1B1917] shadow-lg"
          >
            <nav aria-label="Menu mobile" className="px-6 py-6 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 text-base font-medium text-[#1B1917] border-b border-[#E2DDD3]/70 last:border-b-0 hover:text-[#8B6B43] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBriefDrawer();
                }}
                className="mt-4 w-full min-h-[44px] bg-[#1B1917] text-[#F7F5F0] text-xs font-semibold tracking-wider uppercase py-3 px-5 hover:bg-[#8B6B43] transition-colors cursor-pointer"
              >
                <span className="tabular-nums">{ctaLabel}</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
