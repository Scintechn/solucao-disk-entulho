"use client";

import { business, whatsappQuoteLink } from "@/lib/business";
import { MessageCircle } from "lucide-react";

export function WhatsAppFab() {
  return (
    <a
      href={whatsappQuoteLink()}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 hover:shadow-xl transition-all z-30"
      title="Abrir WhatsApp"
      aria-label="Contatar pelo WhatsApp"
    >
      <MessageCircle size={24} />
    </a>
  );
}
