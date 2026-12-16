import { business } from "@/lib/business";
import { Container } from "./ui/Container";
import { Logo } from "./Logo";
import { Phone, MessageCircle, Clock } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
      {/* Top bar: Hours + contact info (desktop) */}
      <div className="hidden sm:block bg-slate-50 border-b border-slate-200">
        <Container className="py-2 flex items-center justify-between text-xs text-slate-600">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Clock size={14} className="text-orange-600" />
              <span>
                <span className="font-semibold text-slate-900">Seg-Sex:</span> 7h-17h
              </span>
            </div>
            <span className="text-slate-300">•</span>
            <div className="flex items-center gap-1">
              <span className="font-semibold text-slate-900">Sábado:</span> 7h-11h
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${business.phone.landline.href.split(":")[1]}`}
              className="flex items-center gap-1 text-slate-700 hover:text-orange-600 transition-colors font-medium"
              title="Ligar para a Solução"
            >
              <Phone size={14} />
              {business.phone.landline.display}
            </a>
            <span className="text-slate-300">•</span>
            <a
              href={business.phone.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-green-600 hover:text-green-700 transition-colors font-medium"
              title="Contatar pelo WhatsApp"
            >
              <MessageCircle size={14} />
              Emergência: {business.phone.whatsapp.display}
            </a>
          </div>
        </Container>
      </div>

      {/* Main header */}
      <Container className="py-3 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex-shrink-0 hover:opacity-80 transition-opacity">
          <Logo size="md" variant="horizontal" />
        </a>

        {/* Mobile: Just WhatsApp button, Desktop: Phone + WhatsApp */}
        <div className="flex items-center gap-3">
          <a
            href={`tel:${business.phone.landline.href.split(":")[1]}`}
            className="hidden lg:flex items-center gap-2 text-slate-700 hover:text-orange-600 transition-colors px-3 py-2"
            title="Ligar"
          >
            <Phone size={18} />
            <span className="text-sm font-medium">{business.phone.landline.display}</span>
          </a>

          <a
            href={business.phone.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors text-sm font-semibold"
            title="Contatar pelo WhatsApp"
          >
            <MessageCircle size={18} />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        </div>
      </Container>
    </header>
  );
}
