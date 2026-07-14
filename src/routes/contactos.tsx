import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from "lucide-react";
import { PageHeader } from "@/components/page-header";

export const Route = createFileRoute("/contactos")({
  head: () => ({
    meta: [
      { title: "Contactos — RA Construção" },
      { name: "description", content: "Fale com a RA Construção. Peça o seu orçamento, agende uma visita ou envie a sua mensagem." },
      { property: "og:title", content: "Contactos — RA Construção" },
      { property: "og:description", content: "Peça o seu orçamento ou agende uma visita." },
    ],
  }),
  component: Page,
});

function Page() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  }

  return (
    <>
      <PageHeader
        eyebrow="Fale Connosco"
        title="Contactos"
        description="Estamos disponíveis para responder a qualquer questão sobre os nossos projetos ou o seu futuro imóvel."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          {/* FORM */}
          <div className="rounded-sm border border-border bg-card p-6 shadow-soft sm:p-10">
            <h2 className="font-display text-3xl">Envie-nos uma mensagem</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Preencha o formulário e entraremos em contacto brevemente.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
              <Field label="Nome" name="nome" required />
              <Field label="Telefone" name="telefone" type="tel" />
              <Field label="Email" name="email" type="email" required />
              <Field label="Assunto" name="assunto" />
              <div className="sm:col-span-2">
                <label className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  Mensagem
                </label>
                <textarea
                  name="mensagem"
                  required
                  rows={5}
                  className="mt-2 w-full rounded-sm border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-accent resize-none"
                />
              </div>
              <div className="sm:col-span-2 flex items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-sm bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
                >
                  <Send className="h-4 w-4" /> Enviar
                </button>
                {sent && (
                  <span className="text-sm text-accent">Obrigado! Entraremos em contacto brevemente.</span>
                )}
              </div>
            </form>
          </div>

          {/* INFO */}
          <div className="space-y-4">
            <InfoCard icon={MapPin} title="Morada">
              Rua da Construção, 100<br />4700-000 Braga, Portugal
            </InfoCard>
            <InfoCard icon={Phone} title="Telefone">
              <a href="tel:+351910000000" className="hover:text-accent">+351 910 000 000</a>
            </InfoCard>
            <InfoCard icon={Mail} title="Email">
              <a href="mailto:geral@ra-construcao.pt" className="hover:text-accent">geral@ra-construcao.pt</a>
            </InfoCard>
            <InfoCard icon={Clock} title="Horário">
              Segunda a Sexta<br />9h00 – 18h30
            </InfoCard>

            <a
              href="https://wa.me/351910000000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 rounded-sm p-5 text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: "oklch(0.7 0.16 155)" }}
            >
              <div className="flex items-center gap-3">
                <MessageCircle className="h-5 w-5" />
                <div>
                  <div className="font-medium">Contacto direto por WhatsApp</div>
                  <div className="text-xs text-white/80">Resposta em minutos</div>
                </div>
              </div>
              <span className="text-sm">→</span>
            </a>
          </div>
        </div>

        {/* MAP */}
        <div className="mt-12 overflow-hidden rounded-sm border border-border">
          <div className="aspect-[16/6] w-full bg-secondary">
            <iframe
              title="Localização RA Construção"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-8.4400%2C41.5450%2C-8.4100%2C41.5620&layer=mapnik&marker=41.5518%2C-8.4229"
              className="h-full w-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
        {label} {required && <span className="text-accent">*</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        className="mt-2 w-full rounded-sm border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-accent"
      />
    </div>
  );
}

function InfoCard({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4 rounded-sm border border-border bg-card p-5">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-sm bg-accent/10 text-accent">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <div className="text-xs uppercase tracking-[0.15em] text-muted-foreground">{title}</div>
        <div className="mt-1 text-sm">{children}</div>
      </div>
    </div>
  );
}