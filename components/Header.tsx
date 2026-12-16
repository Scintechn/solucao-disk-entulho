import { business } from "@/lib/business";
import { Container } from "./ui/Container";
import { Logo } from "./Logo";
import { Phone, MessageCircle, Clock } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-40">
      {/* Top bar: Hours + contact info (desktop) */}
      <div className="hidden sm:block bg-slate-900 border-b border-slate-700">
        <Container className="py-2 flex items-center justify-between text-xs text-slate-300">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Clock size={14} className="text-orange-600" />
              <span>
                <span className="font-semibold text-white">Seg-Sex:</span> 7h-17h
              </span>
            </div>
            <span className="text-slate-600">•</span>
            <div className="flex items-center gap-1">
              <span className="font-semibold text-white">Sábado:</span> 7h-11h
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${business.phone.landline.href.split(":")[1]}`}
              className="flex items-center gap-1 text-slate-300 hover:text-orange-400 transition-colors font-medium"
              title="Ligar para a Solução"
            >
              <Phone size={14} />
              {business.phone.landline.display}
            </a>
            <span className="text-slate-600">•</span>
            <a
              href={business.phone.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-green-400 hover:text-green-300 transition-colors font-medium"
              title="Contatar pelo WhatsApp"
            >
              <MessageCircle size={14} />
              Emergência: {business.phone.whatsapp.display}
            </a>
          </div>
        </Container>
      </div>

      {/* Main header - RED/ORANGE background (like Itapuan) */}
      <div className="bg-gradient-to-r from-red-700 to-orange-600 py-4">
        <Container className="flex items-center justify-between">
          {/* Logo - LARGE and prominent */}
          <a href="/" className="flex-shrink-0 hover:opacity-90 transition-opacity">
            <div className="flex items-center gap-3">
              {/* Dumpster icon - larger */}
              <svg
                width={48}
                height={48}
                viewBox="0 0 64 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-white"
                style={{ transform: "rotate(-15deg)" }}
              >
                <g fill="currentColor">
                  <path
                    d="M 12 28 L 8 48 L 56 48 L 52 28 Z"
                    fill="currentColor"
                    opacity="0.9"
                  />
                  <rect x="12" y="24" width="40" height="4" fill="currentColor" />
                  <circle cx="32" cy="22" r="3" fill="currentColor" opacity="0.6" />
                </g>
                <g fill="white" opacity="0.15">
                  <path d="M 14 30 L 16 46 L 20 46 L 18 30 Z" />
                </g>
              </svg>

              {/* Name - single line, large */}
              <div className="flex items-baseline gap-1 leading-tight">
                <span className="font-black text-white text-2xl">SOLUÇÃO</span>
                <span className="font-bold text-orange-100 text-lg">DISK ENTULHO</span>
              </div>
            </div>
          </a>

          {/* Right side: Phone + WhatsApp */}
          <div className="flex items-center gap-4">
            <a
              href={`tel:${business.phone.landline.href.split(":")[1]}`}
              className="hidden lg:flex items-center gap-2 text-white hover:text-orange-100 transition-colors"
              title="Ligar"
            >
              <Phone size={18} />
              <span className="text-sm font-semibold">{business.phone.landline.display}</span>
            </a>

            <a
              href={business.phone.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors text-sm font-bold shadow-lg"
              title="Contatar pelo WhatsApp"
            >
              <MessageCircle size={18} />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </div>
        </Container>
      </div>
    </header>
  );
}
