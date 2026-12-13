import {
  FurniturePiece,
  ProductCategory,
  STUDIO_INFO,
} from '../data/atelierData';

export interface QuoteSelectionItem {
  pieceId: string;
  pieceName: string;
  finishId: string;
  finishName: string;
  dimensions: string;
  quantity: number;
  customNotes?: string;
}

export interface ProjectInquiryPayload {
  name: string;
  contact: string;
  city: string;
  profile: 'cliente' | 'arquiteto';
  message: string;
}

export interface ValidationErrors {
  name?: string;
  contact?: string;
  message?: string;
}

export function filterPiecesByCategory(
  pieces: FurniturePiece[],
  category: ProductCategory
): FurniturePiece[] {
  if (category === 'todas') {
    return pieces;
  }
  return pieces.filter((piece) => piece.category === category);
}

export function addOrIncrementSelection(
  current: QuoteSelectionItem[],
  piece: FurniturePiece,
  finishId: string,
  customNotes = ''
): QuoteSelectionItem[] {
  const finish =
    piece.finishes.find((item) => item.id === finishId) ?? piece.finishes[0];

  const existingIndex = current.findIndex(
    (item) => item.pieceId === piece.id && item.finishId === finish.id
  );

  if (existingIndex >= 0) {
    return current.map((item, index) =>
      index === existingIndex
        ? {
            ...item,
            quantity: item.quantity + 1,
            customNotes: customNotes.trim() || item.customNotes,
          }
        : item
    );
  }

  return [
    ...current,
    {
      pieceId: piece.id,
      pieceName: piece.name,
      finishId: finish.id,
      finishName: finish.name,
      dimensions: piece.dimensions,
      quantity: 1,
      customNotes: customNotes.trim() || undefined,
    },
  ];
}

export function updateSelectionQuantity(
  current: QuoteSelectionItem[],
  pieceId: string,
  finishId: string,
  delta: number
): QuoteSelectionItem[] {
  return current
    .map((item) => {
      if (item.pieceId === pieceId && item.finishId === finishId) {
        return { ...item, quantity: item.quantity + delta };
      }
      return item;
    })
    .filter((item) => item.quantity > 0);
}

export function getTotalSelectedCount(items: QuoteSelectionItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function validateProjectInquiry(
  payload: ProjectInquiryPayload
): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!payload.name.trim() || payload.name.trim().length < 2) {
    errors.name = 'Informe seu nome completo para identificarmos o atendimento.';
  }
  const cleanContact = payload.contact.trim();
  if (!cleanContact || cleanContact.length < 6) {
    errors.contact = 'Informe um WhatsApp ou e-mail válido para retorno.';
  }
  if (!payload.message.trim() || payload.message.trim().length < 8) {
    errors.message = 'Descreva brevemente o ambiente ou as medidas desejadas.';
  }
  return errors;
}

export function buildWhatsAppUrl(customMessage: string): string {
  const encoded = encodeURIComponent(customMessage.trim());
  return `https://wa.me/${STUDIO_INFO.whatsappDigits}?text=${encoded}`;
}

export function buildSelectionWhatsAppMessage(
  items: QuoteSelectionItem[],
  inquiry?: Partial<ProjectInquiryPayload>
): string {
  const lines: string[] = [
    `Olá, equipe ${STUDIO_INFO.brandName}. Gostaria de solicitar atendimento para um projeto:`,
  ];

  if (inquiry?.name?.trim()) {
    const roleLabel =
      inquiry.profile === 'arquiteto' ? 'Arquiteto(a) / Especificador(a)' : 'Cliente Final';
    lines.push(`• Nome: ${inquiry.name.trim()} (${roleLabel})`);
  }

  if (inquiry?.city?.trim()) {
    lines.push(`• Cidade/UF: ${inquiry.city.trim()}`);
  }

  if (items.length > 0) {
    lines.push('', 'Peças selecionadas no catálogo:');
    items.forEach((item) => {
      lines.push(
        `- ${item.quantity}x ${item.pieceName} (${item.finishName} · ${item.dimensions})${
          item.customNotes ? ` — Obs: ${item.customNotes}` : ''
        }`
      );
    });
  }

  if (inquiry?.message?.trim()) {
    lines.push('', `Detalhes do projeto: ${inquiry.message.trim()}`);
  }

  return lines.join('\n');
}
