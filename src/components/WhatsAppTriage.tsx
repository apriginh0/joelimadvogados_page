"use client";

import {
  createContext,
  useActionState,
  useContext,
  useEffect,
  useId,
  useState,
  type ReactNode,
} from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import { MessageCircle, X, ExternalLink, Loader2, ShieldCheck } from "lucide-react";
import { startWhatsAppTriage, type WhatsAppTriageState } from "@/app/actions/sendEmail";
import { SITE_DATA } from "@/content/siteData";
import { cn } from "@/lib/utils";

interface WhatsAppTriageContextValue {
  openTriage: (defaultArea?: "Direito Previdenciário" | "Direito Civil" | "Outra demanda") => void;
}

const WhatsAppTriageContext = createContext<WhatsAppTriageContextValue | null>(null);

export function useWhatsAppTriage() {
  const ctx = useContext(WhatsAppTriageContext);
  if (!ctx) {
    throw new Error("useWhatsAppTriage deve ser usado dentro de WhatsAppTriageProvider");
  }
  return ctx;
}

const initialTriageState: WhatsAppTriageState = {
  success: false,
  message: "",
  errors: {},
};

export function WhatsAppTriageProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultArea, setDefaultArea] = useState<
    "Direito Previdenciário" | "Direito Civil" | "Outra demanda"
  >("Direito Previdenciário");

  const openTriage = (
    area: "Direito Previdenciário" | "Direito Civil" | "Outra demanda" = "Direito Previdenciário"
  ) => {
    setDefaultArea(area);
    setIsOpen(true);
  };

  const closeTriage = () => setIsOpen(false);

  return (
    <WhatsAppTriageContext.Provider value={{ openTriage }}>
      {children}
      {isOpen && <WhatsAppTriageDialog defaultArea={defaultArea} onClose={closeTriage} />}
    </WhatsAppTriageContext.Provider>
  );
}

function WhatsAppTriageDialog({
  defaultArea,
  onClose,
}: {
  defaultArea: "Direito Previdenciário" | "Direito Civil" | "Outra demanda";
  onClose: () => void;
}) {
  const [state, formAction] = useActionState(startWhatsAppTriage, initialTriageState);
  const titleId = useId();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (state.success && state.whatsappUrl) {
      window.open(state.whatsappUrl, "_blank", "noopener,noreferrer");
    }
  }, [state.success, state.whatsappUrl]);

  return (
    <div
      className="fixed inset-0 z-[70] bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="w-full max-w-md bg-white rounded-[2rem] shadow-2xl border border-gray-100 overflow-hidden animate-fade-slide-up"
      >
        <div className="bg-secondary text-white px-7 py-6 flex items-start justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.25em] text-emerald-300 font-bold">
              <ShieldCheck size={14} /> Atendimento Protegido
            </span>
            <h2 id={titleId} className="text-xl font-bold">
              Iniciar conversa no WhatsApp
            </h2>
            <p className="text-xs text-white/70">
              {SITE_DATA.office.fullName} • {SITE_DATA.office.oab}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de atendimento"
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-7">
          {state.success && state.whatsappUrl ? (
            <div className="space-y-5 text-center py-4">
              <p className="text-sm text-gray-700 leading-relaxed">{state.message}</p>
              <a
                href={state.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-primary text-white font-bold uppercase tracking-widest text-xs hover:bg-emerald-800 transition-colors"
              >
                <MessageCircle size={18} />
                Continuar para o WhatsApp
                <ExternalLink size={14} />
              </a>
            </div>
          ) : (
            <form action={formAction} className="space-y-4">
              {/* Honeypot anti-bot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="wa-website">Não preencha este campo</label>
                <input
                  id="wa-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="wa-name"
                  className="text-xs font-bold text-gray-700 uppercase tracking-wider block"
                >
                  Seu Nome
                </label>
                <input
                  id="wa-name"
                  name="name"
                  type="text"
                  required
                  maxLength={120}
                  autoComplete="name"
                  placeholder="Ex: Maria Oliveira"
                  aria-invalid={Boolean(state.errors?.name)}
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
                />
                {state.errors?.name?.[0] && (
                  <p className="text-xs text-red-600 font-medium">{state.errors.name[0]}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="wa-area"
                  className="text-xs font-bold text-gray-700 uppercase tracking-wider block"
                >
                  Área da Dúvida
                </label>
                <select
                  id="wa-area"
                  name="area"
                  defaultValue={defaultArea}
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
                >
                  <option value="Direito Previdenciário">Direito Previdenciário (INSS)</option>
                  <option value="Direito Civil">Direito Civil</option>
                  <option value="Outra demanda">Outra demanda jurídica</option>
                </select>
                {state.errors?.area?.[0] && (
                  <p className="text-xs text-red-600 font-medium">{state.errors.area[0]}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="wa-summary"
                  className="text-xs font-bold text-gray-700 uppercase tracking-wider block"
                >
                  Breve Resumo <span className="text-gray-400 font-normal">(opcional)</span>
                </label>
                <textarea
                  id="wa-summary"
                  name="summary"
                  rows={2}
                  maxLength={500}
                  placeholder="Ex: Dúvida sobre aposentadoria ou revisão..."
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm resize-none"
                />
                {state.errors?.summary?.[0] && (
                  <p className="text-xs text-red-600 font-medium">{state.errors.summary[0]}</p>
                )}
              </div>

              {state.message && !state.success && (
                <p
                  role="alert"
                  className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-3"
                >
                  {state.message}
                </p>
              )}

              <p className="text-[11px] text-gray-500 leading-relaxed">
                Ao prosseguir, seus dados são utilizados apenas para iniciar seu atendimento, nos
                termos da nossa{" "}
                <Link
                  href={SITE_DATA.links.privacy}
                  onClick={onClose}
                  className="text-primary underline underline-offset-2 font-medium"
                >
                  Política de Privacidade
                </Link>
                .
              </p>

              <TriageSubmitButton />
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function TriageSubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-primary text-white font-bold uppercase tracking-widest text-xs shadow-[0_10px_25px_rgba(4,120,87,0.25)] hover:bg-emerald-800 disabled:opacity-60 transition-all cursor-pointer"
    >
      {pending ? (
        <>
          <Loader2 size={18} className="animate-spin" /> Validando...
        </>
      ) : (
        <>
          <MessageCircle size={18} /> Iniciar Atendimento no WhatsApp
        </>
      )}
    </button>
  );
}

interface WhatsAppButtonProps {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "unstyled";
  defaultArea?: "Direito Previdenciário" | "Direito Civil" | "Outra demanda";
  ariaLabel?: string;
}

export function WhatsAppButton({
  children,
  className,
  variant = "primary",
  defaultArea = "Direito Previdenciário",
  ariaLabel,
}: WhatsAppButtonProps) {
  const { openTriage } = useWhatsAppTriage();

  if (variant === "unstyled") {
    return (
      <button
        type="button"
        onClick={() => openTriage(defaultArea)}
        aria-label={ariaLabel}
        className={cn("cursor-pointer text-left", className)}
      >
        {children}
      </button>
    );
  }

  const baseStyles =
    "inline-flex items-center justify-center gap-2 px-8 py-4 font-bold uppercase tracking-widest text-[10px] transition-all rounded-xl hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer";

  const variants = {
    primary:
      "bg-primary text-white shadow-[0_10px_25px_rgba(4,120,87,0.25)] hover:shadow-[0_20px_40px_rgba(4,120,87,0.35)] hover:bg-emerald-800 focus:ring-primary",
    secondary:
      "bg-secondary text-white shadow-lg shadow-secondary/20 hover:bg-opacity-90 focus:ring-secondary",
    outline:
      "bg-white border border-gray-200 text-secondary hover:bg-gray-50 hover:border-secondary focus:ring-gray-200",
    ghost: "bg-transparent text-secondary hover:bg-gray-50 focus:ring-gray-100",
  };

  return (
    <button
      type="button"
      onClick={() => openTriage(defaultArea)}
      aria-label={ariaLabel}
      className={cn(baseStyles, variants[variant], className)}
    >
      {children}
    </button>
  );
}
