import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { OFFICE_ADDRESS_SHORT } from "@/lib/location";

export const metadata: Metadata = {
  title: "Política de Privacidade | Personal Office",
  description:
    "Como a Personal Office trata os dados de quem visita o site e fala com a gente pelo WhatsApp: cookies do Google e do Meta, seus direitos pela LGPD e como pedir.",
};

const ATUALIZADA_EM = "11 de dezembro de 2026";
const EMAIL = "atendimento@personaloffice.com.br";

function Secao({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="mt-10 first:mt-0">
      <h2 className="font-display text-xl font-extrabold tracking-tight text-[#0D3B45] sm:text-2xl">
        {titulo}
      </h2>
      <div className="mt-3 space-y-3 text-[0.98rem] leading-relaxed text-[#0D3B45]/85 [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}

const linkClasse =
  "font-semibold text-[#00829A] underline decoration-[#00829A]/40 underline-offset-2 hover:decoration-[#00829A]";

export default function PoliticaDePrivacidade() {
  return (
    <main className="min-h-screen bg-[#EEF4F5] pb-16">
      <div className="mx-auto w-full max-w-3xl px-5 pt-6 sm:px-8 sm:pt-10">
        <Link href="/" className="inline-flex rounded-xl bg-white px-3 py-2 shadow-sm" aria-label="Personal Office, página inicial">
          <Image src="/logo-personal-certo-03.svg" alt="Personal Office" width={578} height={150} className="h-7 w-auto" />
        </Link>

        <h1 className="font-display mt-10 text-[2rem] font-extrabold leading-tight tracking-tight text-[#0D3B45] sm:text-5xl">
          Política de privacidade
        </h1>
        <p className="mt-3 text-sm text-[#0D3B45]/70">Atualizada em {ATUALIZADA_EM}.</p>

        <article className="mt-8 rounded-3xl bg-white p-6 shadow-sm sm:p-10">
          <Secao titulo="Quem somos">
            <p>
              A Personal Office oferece endereço comercial e fiscal, escritório virtual, sala executiva, sala de
              reunião e aluguel de salas comerciais em {OFFICE_ADDRESS_SHORT}. Somos os responsáveis pelos dados
              tratados neste site e no nosso atendimento.
            </p>
            <p>
              Para qualquer assunto sobre os seus dados, escreva para{" "}
              <a href={`mailto:${EMAIL}`} className={linkClasse}>
                {EMAIL}
              </a>
              .
            </p>
          </Secao>

          <Secao titulo="Que dados usamos e para quê">
            <ul>
              <li>
                <strong>O que você manda pelo WhatsApp.</strong> Os botões do site abrem uma conversa com a gente no
                WhatsApp, com uma mensagem pronta. Usamos o seu nome, o seu telefone e o que você escrever para
                responder, enviar proposta e prestar o serviço contratado.
              </li>
              <li>
                <strong>De onde você veio.</strong> Quando você chega por um anúncio ou link de parceiro, a mensagem
                pronta do WhatsApp diz a origem (por exemplo, &ldquo;via Google&rdquo; ou &ldquo;via Meta Ads&rdquo;)
                e, às vezes, o nome da campanha. Essa origem fica guardada no seu navegador por até 7 dias, para não
                se perder se você abrir outra página do site antes de falar com a gente.
              </li>
              <li>
                <strong>Formulário de parceria.</strong> Na página para imobiliárias e corretores, o nome e o CRECI
                vão só na mensagem do WhatsApp. O site não guarda esses dados.
              </li>
              <li>
                <strong>Navegação no site.</strong> Usamos ferramentas do Google e do Meta, descritas abaixo, para
                saber quais anúncios trazem visitas e contatos.
              </li>
              <li>
                <strong>Contratação.</strong> Os documentos pedidos para fechar contrato são tratados conforme o
                contrato e a área do cliente, que tem política própria.
              </li>
            </ul>
          </Secao>

          <Secao titulo="Cookies e ferramentas de medição">
            <p>Cookies são pequenos arquivos que o site guarda no seu navegador. Usamos:</p>
            <ul>
              <li>
                <strong>Google (Google Tag Manager e Google Ads):</strong> mede quais anúncios do Google trazem
                visitas e cliques no WhatsApp e permite mostrar anúncios a quem já visitou o site.
              </li>
              <li>
                <strong>Meta (Pixel do Meta, do Facebook e do Instagram):</strong> registra as páginas vistas e os
                cliques nos botões do WhatsApp, para medir e melhorar os anúncios no Facebook e no Instagram e
                mostrá-los a quem já visitou o site.
              </li>
              <li>
                <strong>Mapa do Google</strong> na página inicial, que é carregado pelo próprio Google.
              </li>
            </ul>
            <p>Em geral, esses cookies duram até 90 dias e são renovados a cada visita.</p>
          </Secao>

          <Secao titulo="Como recusar">
            <ul>
              <li>
                No aviso de cookies do site, o botão &ldquo;Recusar os do Meta&rdquo; desliga o Pixel do Meta neste
                navegador.
              </li>
              <li>
                Você pode apagar ou bloquear cookies nas configurações do seu navegador. Isso vale para o Google e
                para o Meta.
              </li>
              <li>
                Você também pode ajustar os anúncios que vê em{" "}
                <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer" className={linkClasse}>
                  Minha Central de Anúncios do Google
                </a>{" "}
                e nas{" "}
                <a
                  href="https://accountscenter.facebook.com/ad_preferences"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClasse}
                >
                  preferências de anúncios do Meta
                </a>
                .
              </li>
            </ul>
          </Secao>

          <Secao titulo="Com quem os dados são compartilhados">
            <p>
              Só com os serviços que fazem o site e o atendimento funcionarem: Google e Meta (medição e anúncios),
              WhatsApp (conversa) e Vercel (hospedagem do site, que registra dados técnicos de acesso, como
              endereço IP). Esses serviços podem guardar dados fora do Brasil, seguindo as próprias políticas de
              privacidade.
            </p>
          </Secao>

          <Secao titulo="Por que podemos usar esses dados">
            <ul>
              <li>Para responder e fechar contrato: porque você pediu o contato (LGPD, art. 7º, V).</li>
              <li>
                Para medir e mostrar anúncios: legítimo interesse em saber quais anúncios funcionam, com a opção de
                recusar descrita acima (LGPD, art. 7º, IX).
              </li>
              <li>Para cumprir obrigações legais, como as fiscais (LGPD, art. 7º, II).</li>
            </ul>
          </Secao>

          <Secao titulo="Por quanto tempo">
            <p>
              Guardamos as conversas e os dados de clientes pelo tempo do atendimento e do contrato e pelo prazo
              que a lei exigir depois disso. A origem da visita fica no seu navegador por até 7 dias.
            </p>
          </Secao>

          <Secao titulo="Seus direitos">
            <p>Pela Lei Geral de Proteção de Dados (Lei 13.709/2018), você pode pedir:</p>
            <ul>
              <li>confirmação de que tratamos seus dados e acesso a eles;</li>
              <li>correção de dados incompletos ou errados;</li>
              <li>anonimização, bloqueio ou eliminação de dados desnecessários;</li>
              <li>portabilidade e informação sobre com quem os dados foram compartilhados;</li>
              <li>revogação do consentimento e oposição ao uso baseado em legítimo interesse.</li>
            </ul>
            <p>
              Peça pelo e-mail{" "}
              <a href={`mailto:${EMAIL}`} className={linkClasse}>
                {EMAIL}
              </a>
              . Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).
            </p>
          </Secao>

          <Secao titulo="Mudanças nesta política">
            <p>
              Se mudarmos a forma de tratar os dados, atualizamos esta página e a data no topo.
            </p>
          </Secao>
        </article>

        <p className="mt-8 text-sm text-[#0D3B45]/70">
          <Link href="/" className={linkClasse}>
            Voltar ao site
          </Link>{" "}
          · © {new Date().getFullYear()} Personal Office
        </p>
      </div>
    </main>
  );
}
