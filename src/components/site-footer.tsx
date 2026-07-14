import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Linkedin, Phone, Mail, MapPin } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-sm bg-background text-foreground font-display text-lg font-semibold">
                RA
              </span>
              <div className="leading-tight">
                <div className="font-display text-lg">RA Construção</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-background/60">
                  Casas Modernas
                </div>
              </div>
            </div>
            <p className="mt-6 text-sm text-background/70 leading-relaxed">
              Projetamos, construímos e vendemos casas pensadas para viver com qualidade.
              Trabalho artesanal com padrões contemporâneos.
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-background/50">Navegação</h4>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                ["/", "Home"],
                ["/casas-construidas", "Casas Construídas"],
                ["/casas-em-construcao", "Em Construção"],
                ["/vendidas", "Vendidas"],
                ["/quem-somos", "Quem Somos"],
                ["/contactos", "Contactos"],
              ].map(([to, label]) => (
                <li key={to}>
                  <Link to={to as string} className="text-background/70 hover:text-background transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-background/50">Contactos</h4>
            <ul className="mt-5 space-y-3 text-sm text-background/70">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span>Rua da Construção, 100<br />4700-000 Braga, Portugal</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0" />
                <a href="tel:+351910000000" className="hover:text-background">+351 910 000 000</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0" />
                <a href="mailto:geral@ra-construcao.pt" className="hover:text-background">geral@ra-construcao.pt</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-background/50">Contacto Rápido</h4>
            <p className="mt-5 text-sm text-background/70">
              Fale connosco diretamente pelo WhatsApp e receba resposta em minutos.
            </p>
            <a
              href="https://wa.me/351910000000"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center rounded-sm bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
            >
              WhatsApp
            </a>
            <div className="mt-6 flex gap-3">
              <a href="#" aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-sm border border-background/20 hover:bg-background/10 transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" aria-label="Facebook" className="grid h-9 w-9 place-items-center rounded-sm border border-background/20 hover:bg-background/10 transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" aria-label="LinkedIn" className="grid h-9 w-9 place-items-center rounded-sm border border-background/20 hover:bg-background/10 transition-colors">
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-background/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-background/50">
            © {new Date().getFullYear()} RA Construção. Todos os direitos reservados.
          </p>
          <p className="text-xs text-background/50">
            Design premium — Construção com alma.
          </p>
        </div>
      </div>
    </footer>
  );
}