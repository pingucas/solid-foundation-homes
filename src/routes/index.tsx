import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, HardHat, Award, Sparkles, MapPin } from "lucide-react";
import { useMemo } from "react";
import heroImage from "@/assets/hero-house.jpg";
import aboutInterior from "@/assets/about-interior.jpg";
import { houses } from "@/data/houses";
import { HouseCard } from "@/components/house-card";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const featured = useMemo(() => {
    const pool = houses.filter((h) => h.status !== "sold");
    return [...pool].sort((a, b) => (a.id + b.id).length - (b.id + a.id).length).slice(0, 6);
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="relative isolate h-[92vh] min-h-[600px] w-full overflow-hidden">
        <img
          src={heroImage}
          alt="Moradia moderna construída pela RA"
          width={1920}
          height={1200}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/80" />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-16 sm:px-6 lg:px-8 lg:pb-32">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-sm bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-white backdrop-blur">
              <Sparkles className="h-3 w-3" /> Construtora Portuguesa
            </span>
            <h1 className="mt-6 font-display text-5xl leading-[1.05] text-white sm:text-6xl lg:text-7xl">
              Casas pensadas <em className="italic text-accent">para viver</em>,
              <br className="hidden sm:inline" /> construídas para durar.
            </h1>
            <p className="mt-6 max-w-xl text-base text-white/80 sm:text-lg">
              Somos uma construtora que projeta, edifica e vende as suas próprias
              casas. Cada projeto é acompanhado de perto, do primeiro traço à
              entrega das chaves.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/casas-construidas"
                className="inline-flex items-center gap-2 rounded-sm bg-accent px-6 py-3.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
              >
                Ver Casas <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contactos"
                className="inline-flex items-center gap-2 rounded-sm border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-medium text-white backdrop-blur transition-colors hover:bg-white/15"
              >
                Fale Connosco
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 z-10 hidden border-t border-white/10 bg-black/30 backdrop-blur lg:block">
          <div className="mx-auto grid max-w-7xl grid-cols-4 divide-x divide-white/10 px-8">
            {[
              ["+120", "Casas Entregues"],
              ["18", "Anos de Experiência"],
              ["12", "Obras em Curso"],
              ["100%", "Satisfação"],
            ].map(([n, l]) => (
              <div key={l} className="px-6 py-5">
                <div className="font-display text-2xl text-white">{n}</div>
                <div className="text-[11px] uppercase tracking-[0.15em] text-white/60">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-end">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-accent">Quem Somos</span>
            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
              Do projeto às chaves, tudo feito por nós.
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-muted-foreground">
            A RA é uma construtora com um método artesanal e uma linguagem
            arquitetónica contemporânea. Projetamos, construímos e vendemos
            casas onde a qualidade, os materiais e o cuidado com o detalhe
            fazem toda a diferença.
          </p>
        </div>
      </section>

      {/* DESTAQUES */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-accent">Projetos</span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">Casas em destaque</h2>
          </div>
          <Link
            to="/casas-construidas"
            className="hidden items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-accent sm:inline-flex"
          >
            Ver todas <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((h) => (
            <HouseCard key={h.id} house={h} />
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="bg-secondary">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-accent">Porquê a RA</span>
              <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
                Qualidade, confiança e acompanhamento em cada obra.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Trabalhamos com equipas próprias e fornecedores selecionados.
                Garantimos rigor no orçamento, no prazo e nos acabamentos — sem
                surpresas.
              </p>

              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                {[
                  { icon: ShieldCheck, title: "Qualidade Certificada", desc: "Materiais e execução com garantia real." },
                  { icon: HardHat, title: "Equipa Própria", desc: "Sem intermediários, sem promessas vagas." },
                  { icon: Award, title: "18 Anos de História", desc: "Uma marca de referência no país." },
                  { icon: Sparkles, title: "Design Contemporâneo", desc: "Arquitetura que valoriza o dia a dia." },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex gap-4">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-sm bg-accent/10 text-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg">{title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <img
                src={aboutInterior}
                alt="Interior de moradia RA"
                loading="lazy"
                width={1600}
                height={1000}
                className="w-full rounded-sm object-cover shadow-elegant"
              />
              <div className="absolute -bottom-6 -left-6 hidden rounded-sm bg-foreground p-6 text-background shadow-elegant sm:block">
                <div className="font-display text-4xl">18+</div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-background/60">
                  Anos de construção
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ZONAS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-accent">Zonas de Atuação</span>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl">Onde construímos</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Atuamos em várias regiões de Portugal continental, com projetos residenciais premium.
          </p>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {["Braga", "Porto", "Guimarães", "Aveiro", "Cascais", "Sintra", "Algarve", "Douro"].map((z) => (
            <div
              key={z}
              className="group flex items-center justify-between rounded-sm border border-border bg-card px-5 py-4 transition-colors hover:border-accent"
            >
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-accent" />
                <span className="font-medium">{z}</span>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-accent" />
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
        <div className="relative overflow-hidden rounded-sm bg-foreground p-10 text-background sm:p-16">
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-center">
            <div>
              <h2 className="font-display text-4xl leading-tight sm:text-5xl">
                Pronto para dar vida à sua casa?
              </h2>
              <p className="mt-5 max-w-xl text-lg text-background/70">
                Peça um orçamento sem compromisso ou visite um dos nossos projetos.
                Respondemos em menos de 24 horas.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link
                to="/contactos"
                className="inline-flex items-center gap-2 rounded-sm bg-accent px-6 py-3.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
              >
                Pedir Orçamento <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="https://wa.me/351910000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-background/20 bg-background/5 px-6 py-3.5 text-sm font-medium text-background transition-colors hover:bg-background/10"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}