"use client";

import { ArrowRight } from "lucide-react";
import { IconeWhatsApp } from "@/components/aluguel/IconeWhatsApp";
import { useWhatsAppUrlMeta } from "@/hooks/useWhatsAppUrl";

type Props = {
  id?: string;
  className?: string;
  /** Linha pequena dentro do botão, embaixo do rótulo. */
  detalhe?: string;
};

/**
 * Único CTA da /assinatura-metaads: link wa.me (o GTM do grupo "(site)" e o Pixel do Meta, em `instrumentation-client.ts`, medem o clique).
 * Laranja da marca com texto escuro (contraste AA), ícone em selo escuro e brilho único no load.
 */
export function BotaoAssinar({ id, className = "", detalhe = "Atendimento pelo WhatsApp" }: Props) {
  const href = useWhatsAppUrlMeta();

  return (
    <a
      id={id}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`botao-assinar flex min-h-16 w-full items-center gap-3 rounded-2xl min-[380px]:gap-3.5 bg-gradient-to-b from-[#FF9A45] to-[#F58220] py-2.5 pl-2.5 pr-5 text-left text-[#062026] shadow-[0_14px_34px_-10px_rgba(245,130,32,0.75),inset_0_1px_0_rgba(255,255,255,0.45)] hover:shadow-[0_18px_40px_-10px_rgba(245,130,32,0.9),inset_0_1px_0_rgba(255,255,255,0.45)] sm:w-auto sm:min-w-[22rem] ${className}`}
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#062026] text-[#25D366]">
        <IconeWhatsApp className="h-6 w-6" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col leading-tight">
        <span className="font-display whitespace-nowrap text-[1rem] font-extrabold tracking-tight min-[380px]:text-[1.08rem]">
          Assinar meu endereço
        </span>
        <span className="text-[0.8rem] font-semibold text-[#062026]/75">{detalhe}</span>
      </span>
      <ArrowRight className="seta hidden h-5 w-5 shrink-0 min-[380px]:block" strokeWidth={2.5} aria-hidden />
    </a>
  );
}
