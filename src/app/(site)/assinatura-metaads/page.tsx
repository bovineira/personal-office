import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, MapPin } from "lucide-react";
import { BarraAssinar } from "@/components/assinatura-meta/BarraAssinar";
import { BotaoAssinar } from "@/components/assinatura-meta/BotaoAssinar";

/**
 * Página só para anúncios do Meta (Facebook/Instagram): fora do índice do Google para não
 * competir com a home. Para liberar a indexação, troque para `true`.
 */
const INDEXABLE = false;

export const metadata: Metadata = {
  title: "Endereço Comercial e Fiscal por R$ 200/mês | Personal Office",
  description:
    "Endereço comercial e fiscal ao lado do Fórum de Santana, na Zona Norte de SP: use no CNPJ, no cartão e no site, com portaria para suas correspondências. Sem fidelidade.",
  robots: INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
};

const incluso = [
  "Endereço fiscal para abrir ou mudar o CNPJ",
  "Uso no cartão de visita, no site e nas redes sociais",
  "Portaria e gerenciamento das suas correspondências",
  "Prédio ao lado do Fórum de Santana, com estacionamento coberto",
];

/**
 * LP /assinatura-metaads: leads do Meta Ads, duas dobras, celular primeiro.
 * Único CTA: "Assinar meu endereço" (wa.me, medido pelo GTM do layout do grupo "(site)" e pelo Pixel do Meta).
 * Planos e textos vêm da home (Plans.tsx e HeroTeste01.tsx): nada novo prometido aqui.
 */
export default function AssinaturaMetaAdsPage() {
  return (
    <>
      <main>
        {/* Dobra 1: oferta + sala real. No celular a foto ocupa o topo e o texto fecha embaixo. */}
        <section className="relative isolate flex min-h-[max(100svh,40rem)] flex-col overflow-hidden bg-[#062026] lg:min-h-[min(100svh,880px)]">
          <div className="absolute inset-x-0 top-0 -z-10 h-[64%] lg:hidden">
            <Image
              src="/images/sala-reuniao/sala-reuniao-03.jpeg"
              alt="Sala de reunião da Personal Office com mesa para oito pessoas"
              fill
              preload
              sizes="100vw"
              className="object-cover object-[50%_58%]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-b from-[#062026]/55 via-[#062026]/25 to-[#062026]"
              aria-hidden
            />
          </div>

          <div className="mx-auto w-full max-w-6xl px-5 pt-5 sm:px-8 lg:pt-8">
            <span className="inline-flex rounded-xl bg-white px-3 py-2 shadow-lg shadow-black/20">
              <Image
                src="/logo-personal-certo-03.svg"
                alt="Personal Office"
                width={578}
                height={150}
                className="h-7 w-auto lg:h-8"
              />
            </span>
          </div>

          <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-5 pb-7 pt-10 sm:px-8 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16 lg:pb-12">
            <div>
              <p
                className="assina-entra inline-flex items-center gap-1.5 rounded-full bg-[#062026]/45 px-3 py-1.5 text-[0.8rem] font-semibold text-white ring-1 ring-white/20 backdrop-blur-sm lg:text-sm"
                style={{ "--d": "0s" } as React.CSSProperties}
              >
                <MapPin className="h-4 w-4 text-[#FF9A45]" aria-hidden />
                Ao lado do Fórum de Santana
                <span className="hidden min-[385px]:inline">· Zona Norte de SP</span>
              </p>

              <h1
                className="assina-entra font-display mt-4 text-[2.05rem] font-extrabold leading-[1.08] tracking-tight text-white min-[390px]:text-[2.3rem] lg:mt-6 lg:text-[3.6rem]"
                style={{ "--d": "0.08s" } as React.CSSProperties}
              >
                Endereço comercial para sua empresa por{" "}
                <span className="whitespace-nowrap text-[#FF9A45]">R$ 200/mês</span>
              </h1>

              <p
                className="assina-entra mt-3.5 max-w-xl text-[0.98rem] leading-relaxed text-white/85 lg:mt-5 lg:text-lg"
                style={{ "--d": "0.16s" } as React.CSSProperties}
              >
                Use no CNPJ, no cartão e no site. A portaria recebe suas correspondências e o
                endereço da sua casa fica fora do cadastro da empresa.
              </p>

              <div
                className="assina-entra mt-6 lg:mt-8"
                style={{ "--d": "0.24s" } as React.CSSProperties}
              >
                <BotaoAssinar id="cta-principal" />
                <ul className="mt-3.5 flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium text-white/80">
                  {["Sem fidelidade", "Ativação imediata"].map((item) => (
                    <li key={item} className="flex items-center gap-1.5">
                      <Check className="h-4 w-4 text-[#25D366]" strokeWidth={3} aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div
              className="assina-entra relative hidden aspect-[4/5] overflow-hidden rounded-[1.75rem] shadow-2xl shadow-black/50 ring-1 ring-white/10 lg:block"
              style={{ "--d": "0.12s" } as React.CSSProperties}
            >
              <Image
                src="/images/sala-reuniao/sala-reuniao-03.jpeg"
                alt="Sala de reunião da Personal Office com mesa para oito pessoas"
                fill
                sizes="(min-width: 1024px) 40vw, 1px"
                className="object-cover object-[50%_60%]"
              />
            </div>
          </div>
        </section>

        {/* Dobra 2: o que vem no plano + a sala executiva (upgrade Light) + rodapé curto. */}
        <section id="plano" className="bg-[#EEF4F5]">
          <div className="mx-auto w-full max-w-6xl px-5 pb-28 pt-14 sm:px-8 lg:pb-10 lg:pt-20">
            <h2 className="font-display max-w-3xl text-[1.75rem] font-extrabold leading-tight tracking-tight text-[#0D3B45] lg:text-[2.5rem]">
              O que vem na assinatura de R$ 200
            </h2>

            <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-10 lg:mt-12 lg:grid-cols-2 lg:gap-12">
              <div className="rounded-[1.75rem] bg-[#0D3B45] p-5 text-white min-[380px]:p-6 shadow-xl shadow-[#0D3B45]/25 sm:p-8">
                <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-[#FF9A45]">
                  Endereço comercial e fiscal
                </p>
                <p className="mt-2 flex items-baseline gap-1">
                  <span className="font-display text-5xl font-extrabold tracking-tight">R$ 200</span>
                  <span className="text-lg font-semibold text-white/80">/mês</span>
                </p>
                <p className="mt-1.5 text-sm text-white/70">
                  Para prestadores de serviço sem Inscrição Estadual.
                </p>

                <ul className="mt-6 space-y-3.5 border-t border-white/15 pt-6">
                  {incluso.map((item) => (
                    <li key={item} className="flex gap-3 text-[0.98rem] leading-snug">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F58220]">
                        <Check className="h-3.5 w-3.5 text-[#062026]" strokeWidth={3.5} aria-hidden />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <BotaoAssinar
                  id="cta-plano"
                  detalhe="Sem fidelidade"
                  className="mt-8 sm:w-full"
                />
              </div>

              <div className="flex flex-col">
                <div className="group relative aspect-[4/3] overflow-hidden rounded-[1.75rem] shadow-lg shadow-[#0D3B45]/15">
                  <Image
                    src="/images/sala-reuniao/sala-reuniao-01.jpeg"
                    alt="Sala executiva da Personal Office com duas mesas de trabalho"
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="font-display mt-6 text-xl font-bold text-[#0D3B45] lg:text-2xl">
                  Vai receber clientes?
                </h3>
                <p className="mt-2 text-[0.98rem] leading-relaxed text-[#0D3B45]/80 lg:text-lg">
                  No plano Light, por R$ 280/mês, além do endereço você usa 2h de sala de reunião e
                  8h de sala executiva. É só pedir no mesmo WhatsApp.
                </p>
              </div>
            </div>

            <footer className="mt-14 border-t border-[#0D3B45]/15 pt-6 text-sm leading-relaxed text-[#0D3B45]/70 lg:mt-16">
              <p>
                Personal Office · Av. Engº Caetano Álvares, 530 · Casa Verde · São Paulo, SP
              </p>
              <p>
                WhatsApp (11) 98715-0043 · © {new Date().getFullYear()} Personal Office · <Link href="/privacidade" className="inline-block py-2 underline underline-offset-2 hover:opacity-80">Política de privacidade</Link>
              </p>
            </footer>
          </div>
        </section>
      </main>
      <BarraAssinar />
    </>
  );
}
