import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import {
  ProjectInquiryPayload,
  QuoteSelectionItem,
  ValidationErrors,
  buildSelectionWhatsAppMessage,
  buildWhatsAppUrl,
  validateProjectInquiry,
} from '../utils/catalog';

interface ProjectBriefDrawerProps {
  open: boolean;
  onClose: () => void;
  items: QuoteSelectionItem[];
  prefillMessage?: string;
  onUpdateQuantity: (pieceId: string, finishId: string, delta: number) => void;
  onClearSelection: () => void;
}

export function ProjectBriefDrawer({
  open,
  onClose,
  items,
  prefillMessage = '',
  onUpdateQuantity,
  onClearSelection,
}: ProjectBriefDrawerProps) {
  const shouldReduceMotion = useReducedMotion();
  const [formState, setFormState] = useState<ProjectInquiryPayload>({
    name: '',
    contact: '',
    city: '',
    profile: 'cliente',
    message: prefillMessage,
  });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  useEffect(() => {
    if (prefillMessage) {
      setFormState((prev) => ({
        ...prev,
        message: prefillMessage,
      }));
    }
  }, [prefillMessage]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateProjectInquiry(formState);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const code = `VA-${String(1040 + items.length * 7 + formState.name.trim().length).padStart(
      4,
      '0'
    )}`;
    setSubmittedCode(code);
  };

  const resetSubmission = () => {
    setSubmittedCode(null);
    setFormState({
      name: '',
      contact: '',
      city: '',
      profile: 'cliente',
      message: '',
    });
    setErrors({});
    onClearSelection();
  };

  const whatsAppHandoffUrl = buildWhatsAppUrl(
    buildSelectionWhatsAppMessage(items, formState)
  );

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="brief-drawer-title"
          className="fixed inset-0 z-50 flex justify-end bg-[#141210]/75"
          onClick={onClose}
        >
          <motion.aside
            initial={shouldReduceMotion ? { opacity: 1 } : { x: '100%' }}
            animate={{ x: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-[#F7F5F0] text-[#1B1917] h-full overflow-y-auto border-l border-[#E2DDD3] flex flex-col justify-between"
          >
            <div>
              {/* Drawer header */}
              <div className="px-6 py-5 border-b border-[#E2DDD3] flex items-center justify-between sticky top-0 bg-[#F7F5F0] z-10">
                <div>
                  <p className="text-[11px] font-semibold tracking-widest uppercase text-[#8B6B43]">
                    Atendimento Consultivo
                  </p>
                  <h2
                    id="brief-drawer-title"
                    className="font-display text-2xl font-medium text-[#1B1917]"
                  >
                    Solicitação de Projeto
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar painel de orçamento"
                  className="w-10 h-10 border border-[#E2DDD3] flex items-center justify-center hover:bg-[#1B1917] hover:text-[#F7F5F0] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Selected pieces list */}
              <div className="px-6 py-5 border-b border-[#E2DDD3] bg-[#EFECE5]/45">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#1B1917]">
                    Peças Selecionadas ({items.length})
                  </span>
                  {items.length > 0 && !submittedCode && (
                    <button
                      type="button"
                      onClick={onClearSelection}
                      className="text-xs text-[#5A534A] hover:text-[#1B1917] underline cursor-pointer"
                    >
                      Limpar lista
                    </button>
                  )}
                </div>

                {items.length === 0 ? (
                  <p className="text-xs text-[#5A534A] leading-relaxed">
                    Nenhuma peça adicionada ainda. Você pode enviar uma solicitação geral
                    de marcenaria sob medida abaixo ou selecionar peças na coleção.
                  </p>
                ) : (
                  <ul className="space-y-3">
                    {items.map((item) => (
                      <li
                        key={`${item.pieceId}-${item.finishId}`}
                        className="bg-[#FFFFFF] border border-[#E2DDD3] p-3.5 flex items-start justify-between gap-3"
                      >
                        <div>
                          <p className="font-display text-lg font-medium text-[#1B1917] leading-tight">
                            {item.pieceName}
                          </p>
                          <p className="text-xs text-[#5A534A] mt-0.5">
                            {item.finishName} · {item.dimensions}
                          </p>
                          {item.customNotes && (
                            <p className="text-[11px] text-[#8B6B43] mt-1">
                              Obs.: {item.customNotes}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            aria-label={`Diminuir quantidade de ${item.pieceName}`}
                            onClick={() =>
                              onUpdateQuantity(item.pieceId, item.finishId, -1)
                            }
                            className="w-8 h-8 border border-[#E2DDD3] flex items-center justify-center hover:border-[#1B1917] cursor-pointer"
                          >
                            {item.quantity === 1 ? (
                              <Trash2 className="w-3.5 h-3.5" />
                            ) : (
                              <Minus className="w-3.5 h-3.5" />
                            )}
                          </button>
                          <span className="w-6 text-center text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Aumentar quantidade de ${item.pieceName}`}
                            onClick={() =>
                              onUpdateQuantity(item.pieceId, item.finishId, 1)
                            }
                            className="w-8 h-8 border border-[#E2DDD3] flex items-center justify-center hover:border-[#1B1917] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Form or confirmation state */}
              <div className="p-6">
                {submittedCode ? (
                  <div
                    data-testid="brief-confirmation"
                    className="bg-[#FFFFFF] border border-[#E2DDD3] p-6 space-y-4"
                  >
                    <div className="w-10 h-10 bg-[#1B1917] text-[#F7F5F0] flex items-center justify-center">
                      <Check className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold tracking-wider uppercase text-[#8B6B43] tabular-nums">
                        Solicitação Registrada · #{submittedCode}
                      </p>
                      <h3 className="font-display text-2xl font-medium text-[#1B1917] mt-1">
                        Briefing preparado para nossa bancada técnica
                      </h3>
                      <p className="text-sm text-[#5A534A] mt-2 leading-relaxed">
                        Obrigado, {formState.name}. Como este é um ambiente demonstrativo
                        de portfólio, você pode concluir o envio instantaneamente pelo
                        WhatsApp com todo o resumo preenchido.
                      </p>
                    </div>

                    <div className="pt-2 flex flex-col gap-3">
                      <a
                        href={whatsAppHandoffUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 bg-[#1B1917] text-[#F7F5F0] text-xs font-semibold tracking-wider uppercase hover:bg-[#8B6B43] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Enviar Resumo no WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={resetSubmission}
                        className="w-full min-h-[40px] border border-[#E2DDD3] text-xs font-medium text-[#5A534A] hover:text-[#1B1917] cursor-pointer"
                      >
                        Nova solicitação
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div>
                      <label
                        htmlFor="brief-name"
                        className="block text-xs font-semibold text-[#1B1917] mb-1.5"
                      >
                        Nome completo *
                      </label>
                      <input
                        id="brief-name"
                        type="text"
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="Ex.: Mariana Vasconcelos"
                        className="w-full min-h-[42px] px-3.5 py-2 bg-[#FFFFFF] border border-[#E2DDD3] text-sm text-[#1B1917] focus:outline-none focus:border-[#1B1917]"
                      />
                      {errors.name && (
                        <p className="text-xs text-[#9E3B2B] mt-1">{errors.name}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="brief-contact"
                          className="block text-xs font-semibold text-[#1B1917] mb-1.5"
                        >
                          WhatsApp ou E-mail *
                        </label>
                        <input
                          id="brief-contact"
                          type="text"
                          value={formState.contact}
                          onChange={(e) =>
                            setFormState((prev) => ({ ...prev, contact: e.target.value }))
                          }
                          placeholder="(11) 99999-0000"
                          className="w-full min-h-[42px] px-3.5 py-2 bg-[#FFFFFF] border border-[#E2DDD3] text-sm text-[#1B1917] focus:outline-none focus:border-[#1B1917]"
                        />
                        {errors.contact && (
                          <p className="text-xs text-[#9E3B2B] mt-1">{errors.contact}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="brief-city"
                          className="block text-xs font-semibold text-[#1B1917] mb-1.5"
                        >
                          Cidade / UF
                        </label>
                        <input
                          id="brief-city"
                          type="text"
                          value={formState.city}
                          onChange={(e) =>
                            setFormState((prev) => ({ ...prev, city: e.target.value }))
                          }
                          placeholder="São Paulo / SP"
                          className="w-full min-h-[42px] px-3.5 py-2 bg-[#FFFFFF] border border-[#E2DDD3] text-sm text-[#1B1917] focus:outline-none focus:border-[#1B1917]"
                        />
                      </div>
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-[#1B1917] mb-1.5">
                        Perfil de atendimento
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        {(
                          [
                            { id: 'cliente', label: 'Cliente Residencial' },
                            { id: 'arquiteto', label: 'Arquiteto / Escritório' },
                          ] as const
                        ).map((role) => (
                          <button
                            key={role.id}
                            type="button"
                            onClick={() =>
                              setFormState((prev) => ({ ...prev, profile: role.id }))
                            }
                            aria-pressed={formState.profile === role.id}
                            className={`min-h-[40px] px-3 py-2 border text-xs font-medium transition-colors cursor-pointer ${
                              formState.profile === role.id
                                ? 'border-[#1B1917] bg-[#1B1917] text-[#F7F5F0]'
                                : 'border-[#E2DDD3] bg-[#FFFFFF] text-[#5A534A] hover:border-[#1B1917]'
                            }`}
                          >
                            {role.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="brief-message"
                        className="block text-xs font-semibold text-[#1B1917] mb-1.5"
                      >
                        Detalhes do ambiente ou medidas desejadas *
                      </label>
                      <textarea
                        id="brief-message"
                        rows={4}
                        value={formState.message}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, message: e.target.value }))
                        }
                        placeholder="Descreva o ambiente, prazo estimado da obra ou preferência por visita ao showroom."
                        className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E2DDD3] text-sm text-[#1B1917] focus:outline-none focus:border-[#1B1917]"
                      />
                      {errors.message && (
                        <p className="text-xs text-[#9E3B2B] mt-1">{errors.message}</p>
                      )}
                    </div>

                    <div className="pt-2 space-y-2.5">
                      <button
                        type="submit"
                        className="w-full min-h-[46px] px-6 py-3 bg-[#1B1917] text-[#F7F5F0] text-xs font-semibold tracking-wider uppercase hover:bg-[#8B6B43] transition-colors cursor-pointer"
                      >
                        Registrar Solicitação de Orçamento
                      </button>

                      <a
                        href={whatsAppHandoffUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 border border-[#1B1917] text-xs font-semibold tracking-wider uppercase text-[#1B1917] hover:bg-[#EFECE5] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Abrir direto no WhatsApp</span>
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
