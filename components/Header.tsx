import { business } from "@/lib/business";
import { Container } from "./ui/Container";
import { Phone, MessageCircle } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
      <Container className="py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-red-700 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">S</span>
          </div>
          <span className="font-bold text-slate-900">Solução</span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={`tel:${business.phone.landline.href.split(":")[1]}`}
            className="hidden sm:flex items-center gap-2 text-slate-700 hover:text-red-700 transition-colors"
            title="Ligar para a Solução"
          >
            <Phone size={18} />
            <span className="text-sm font-medium">{business.phone.landline.display}</span>
          </a>

          <a
            href={business.phone.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-green-500 text-white px-3 py-2 rounded-lg hover:bg-green-600 transition-colors text-sm font-medium"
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
