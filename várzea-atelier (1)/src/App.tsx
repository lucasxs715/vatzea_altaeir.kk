import { useMemo, useState } from 'react';
import { AboutAtelierSection } from './components/AboutAtelierSection';
import { CatalogSection } from './components/CatalogSection';
import { DifferentialsSection } from './components/DifferentialsSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GalleryLightbox } from './components/GalleryLightbox';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProjectBriefDrawer } from './components/ProjectBriefDrawer';
import { ShowroomGallerySection } from './components/ShowroomGallerySection';
import {
  FURNITURE_PIECES,
  FurniturePiece,
  GALLERY_ITEMS,
  ProductCategory,
} from './data/atelierData';
import {
  QuoteSelectionItem,
  addOrIncrementSelection,
  filterPiecesByCategory,
  getTotalSelectedCount,
  updateSelectionQuantity,
} from './utils/catalog';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('todas');
  const [inspectedPiece, setInspectedPiece] = useState<FurniturePiece | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [briefDrawerOpen, setBriefDrawerOpen] = useState(false);
  const [briefPrefill, setBriefPrefill] = useState('');
  const [selection, setSelection] = useState<QuoteSelectionItem[]>([]);

  const filteredPieces = useMemo(
    () => filterPiecesByCategory(FURNITURE_PIECES, activeCategory),
    [activeCategory]
  );

  const totalSelectedCount = useMemo(
    () => getTotalSelectedCount(selection),
    [selection]
  );

  const handleAddSelection = (
    piece: FurniturePiece,
    finishId: string,
    customNotes = ''
  ) => {
    setSelection((prev) =>
      addOrIncrementSelection(prev, piece, finishId, customNotes)
    );
    setBriefDrawerOpen(true);
  };

  const handleQuickAddPiece = (piece: FurniturePiece) => {
    handleAddSelection(piece, piece.finishes[0].id);
  };

  const handleUpdateQuantity = (
    pieceId: string,
    finishId: string,
    delta: number
  ) => {
    setSelection((prev) =>
      updateSelectionQuantity(prev, pieceId, finishId, delta)
    );
  };

  const handleOpenShowroomVisit = () => {
    setBriefPrefill(
      'Gostaria de agendar uma visita privativa ao showroom nos Jardins para conhecer amostras de nogueira e travertino.'
    );
    setBriefDrawerOpen(true);
  };

  const handleRequestService = (serviceTitle: string) => {
    setBriefPrefill(
      `Gostaria de solicitar atendimento para o serviço: ${serviceTitle}.`
    );
    setBriefDrawerOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#1B1917] overflow-x-clip">
      <Header
        selectedCount={totalSelectedCount}
        onOpenBriefDrawer={() => setBriefDrawerOpen(true)}
      />

      <main>
        <HeroSection onOpenShowroomVisit={handleOpenShowroomVisit} />

        <AboutAtelierSection
          onOpenBriefDrawer={() => {
            setBriefPrefill('');
            setBriefDrawerOpen(true);
          }}
        />

        <CatalogSection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          pieces={filteredPieces}
          onInspectPiece={setInspectedPiece}
          onQuickAddPiece={handleQuickAddPiece}
          onRequestService={handleRequestService}
        />

        <DifferentialsSection />

        <ShowroomGallerySection
          onOpenLightbox={setLightboxIndex}
          onOpenShowroomVisit={handleOpenShowroomVisit}
        />

        <FaqSection />

        <FinalCtaSection
          onOpenBriefDrawer={() => {
            setBriefPrefill('');
            setBriefDrawerOpen(true);
          }}
        />
      </main>

      <Footer />

      <FloatingWhatsApp />

      <ProductDetailModal
        piece={inspectedPiece}
        onClose={() => setInspectedPiece(null)}
        onAddToSelection={handleAddSelection}
      />

      <GalleryLightbox
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />

      <ProjectBriefDrawer
        open={briefDrawerOpen}
        onClose={() => setBriefDrawerOpen(false)}
        items={selection}
        prefillMessage={briefPrefill}
        onUpdateQuantity={handleUpdateQuantity}
        onClearSelection={() => setSelection([])}
      />
    </div>
  );
}
