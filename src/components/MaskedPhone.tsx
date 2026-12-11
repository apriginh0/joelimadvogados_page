"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface MaskedPhoneProps {
  masked: string;
  className?: string;
  buttonClassName?: string;
}

// Evita expor o número completo no HTML estático / payload RSC para scrapers
function formatPhoneClientSide(): string {
  const parts = ["(87)", "9", "9961", "5807"];
  return `${parts[0]} ${parts[1]} ${parts[2]}-${parts[3]}`;
}

export default function MaskedPhone({ masked, className, buttonClassName }: MaskedPhoneProps) {
  const [revealed, setRevealed] = useState(false);

  return (
    <span className={cn("inline-flex flex-wrap items-center gap-2", className)}>
      <span>{revealed ? formatPhoneClientSide() : masked}</span>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setRevealed((prev) => !prev);
        }}
        className={cn(
          "inline-flex items-center gap-1 text-[11px] font-semibold underline underline-offset-2 cursor-pointer",
          buttonClassName
        )}
      >
        {revealed ? (
          <>
            <EyeOff size={12} /> Ocultar
          </>
        ) : (
          <>
            <Eye size={12} /> Mostrar número
          </>
        )}
      </button>
    </span>
  );
}
