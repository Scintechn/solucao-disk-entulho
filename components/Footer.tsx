"use client";

import { business, addressOneLine } from "@/lib/business";
import { Container } from "./ui/Container";
import { Mail, Phone, MapPin } from "lucide-react";
import { useEffect, useState } from "react";

export function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-slate-900 text-slate-100">
      <Container className="py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-orange-600 rounded flex items-center justify-center">
                <span className="text-white font-bold">S</span>
              </div>
              <span className="font-bold">Solução</span>
            </div>
            <p className="text-slate-300 text-sm">
              {business.legalName} - {business.serviceArea}
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-4">Contato</h3>
            <div className="space-y-2 text-sm text-slate-300">
              <a
                href={business.phone.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-green-400 transition-colors"
              >
                <Phone size={16} />
                WhatsApp: {business.phone.whatsapp.display}
              </a>
              <a
                href={`tel:${business.phone.landline.href.split(":")[1]}`}
                className="flex items-center gap-2 hover:text-orange-400 transition-colors"
              >
                <Phone size={16} />
                Fixo: {business.phone.landline.display}
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-4">Localização</h3>
            <div className="text-sm text-slate-300">
              <div className="flex items-start gap-2 mb-2">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <div>
                  <p>{business.registeredOffice.street}</p>
                  <p>
                    {business.registeredOffice.locality} -{" "}
                    {business.registeredOffice.state}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8">
          <p className="text-center text-slate-400 text-sm">
            &copy; {year} {business.brandName}. Todos os direitos reservados.
          </p>
        </div>
      </Container>
    </footer>
  );
}
