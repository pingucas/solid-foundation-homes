import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Target, Heart, Handshake, Trophy, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import aboutInterior from "@/assets/about-interior.jpg";
import house4 from "@/assets/house-4.jpg";
import house5 from "@/assets/house-5.jpg";
import house2 from "@/assets/house-2.jpg";

export const Route = createFileRoute("/quem-somos")({
  head: () => ({
    meta: [
      { title: "Quem Somos — RA Construção" },
      { name: "description", content: "Conheça a RA Construção: 18 anos a projetar, construir e vender casas com qualidade, confiança e acompanhamento." },
      { property: "og:title", content: "Quem Somos — RA Construção" },
      { property: "og:description", content: "Uma construtora com alma. Casas pensadas para quem valoriza o detalhe." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader
        eyebrow="A Nossa História"
        title="Uma construtora com alma, feita para quem valoriza o detalhe."
        description="Há mais de 18 anos que projetamos e construímos casas em Portugal. O nosso método combina tradição, engenharia e uma sensibilidade contemporânea que se sente em cada acabamento."
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <img
            src={aboutInterior}
            alt="Interior RA"
            loading="lazy"
            width={1600}
            height={1000}
            className="w-full rounded-sm object-cover shadow-elegant"
          />
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-accent">Sobre Nós</span>
            <h2 className="mt-4 font-display text-4xl leading-tight">
              Da fundação ao acabamento — tudo cuidado por nós.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              A RA nasceu com um propósito claro: elevar o padrão da construção
              residencial em Portugal. Trabalhamos com equipas próprias e uma
              rede de artesãos selecionados. Cada casa é uma obra única, pensada
              para durar gerações e valorizar ao longo do tempo.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Somos uma equipa apaixonada por arquitetura, materiais nobres e
              soluções eficientes. Acompanhamos cada cliente do primeiro esboço
              até à entrega das chaves — e continuamos disponíveis muito para
              lá disso.
            </p>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="bg-secondary">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.25em] text-accent">Princípios</span>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl leading-tight">
              A nossa missão, valores e compromisso.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Target, title: "Missão", desc: "Construir casas onde o design, a durabilidade e a eficiência caminham lado a lado." },
              { icon: Heart, title: "Valores", desc: "Honestidade no orçamento, rigor no prazo e respeito pelo cliente. Sempre." },
              { icon: Handshake, title: "Compromisso", desc: "Acompanhamento próximo do primeiro contacto ao pós-venda." },
              { icon: Trophy, title: "Porquê Nós", desc: "Uma construtora que assina o que entrega e defende cada projeto." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-sm bg-card p-6 shadow-soft">
                <div className="grid h-11 w-11 place-items-center rounded-sm bg-accent/10 text-accent">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery strip */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-3">
          {[house4, house5, house2].map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`Projeto RA ${i + 1}`}
              loading="lazy"
              width={1200}
              height={900}
              className="aspect-[4/5] w-full rounded-sm object-cover"
            />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-sm bg-foreground p-10 text-background sm:p-14">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl leading-tight">
                Vamos conversar sobre a sua próxima casa?
              </h2>
              <p className="mt-3 text-background/70">Respondemos em menos de 24 horas.</p>
            </div>
            <Link
              to="/contactos"
              className="inline-flex w-fit items-center gap-2 rounded-sm bg-accent px-6 py-3.5 text-sm font-medium text-accent-foreground"
            >
              Falar com a RA <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}