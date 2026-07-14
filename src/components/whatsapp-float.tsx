import { MessageCircle } from "lucide-react";

export function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/351910000000?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20os%20vossos%20projetos."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-5 right-5 z-50 group flex items-center gap-3 rounded-full bg-[oklch(var(--whatsapp))] px-4 py-3 text-white shadow-elegant transition-transform hover:scale-105"
      style={{ backgroundColor: "oklch(0.7 0.16 155)" }}
    >
      <MessageCircle className="h-5 w-5" strokeWidth={2.2} />
      <span className="hidden sm:inline text-sm font-medium">WhatsApp</span>
    </a>
  );
}