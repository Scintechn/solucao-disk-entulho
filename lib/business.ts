export const business = {
  legalName: "Solução",
  brandName: "Solução",
  tagline: "Disk Entulho",
  siteUrl: "https://solucao-disk-entulho.vercel.app",
  taxId: "TBD", // Confirm with owner
  foundedYear: 2009, // "Mais de 15 anos" suggests ~2009

  registeredOffice: {
    street: "Rua São Salvador, 388",
    postalCode: "77816-220",
    locality: "Araguaína",
    state: "TO",
    country: "Brasil",
  },

  phone: {
    landline: {
      display: "(63) 3414-4259",
      href: "tel:+5563341442590"
    },
    mobile: {
      display: "(63) 3421-1345",
      href: "tel:+5563342113450"
    },
    whatsapp: {
      display: "(63) 99228-4259",
      href: "https://wa.me/5563992284259"
    },
  },

  hours: {
    weekdays: {
      open: "7:00",
      close: "17:00"
    },
    saturday: {
      open: "7:00",
      close: "11:00"
    },
    sundayClosed: true,
  },

  whatsappLink: (message?: string) => {
    const baseNumber = "5563992284259";
    const defaultMsg = "Olá! Quero alugar uma caçamba. Endereço da entrega: ___ / Tipo de material: ___";
    const encoded = encodeURIComponent(message || defaultMsg);
    return `https://wa.me/${baseNumber}?text=${encoded}`;
  },

  mapEmbedSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3980.123!2d-48.206!3d-10.191!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x92c5a1234567890a%3B0x1234567890abcdef!2sRua%20S%C3%A3o%20Salvador%2C%20388%20-%20Araguaina%2C%20TO!5e0!3m2!1spt-BR!2sbr!4v1234567890",
  mapDirectionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Rua+São+Salvador,+388,+Araguaína,+TO",

  googleBusinessUrl: "https://www.google.com/maps/place/Solução+Disk+Entulho",

  serviceArea: "Araguaína e toda região norte do Brasil",
  rating: 4.7,
  reviewCount: 9,
} as const;

export function whatsappQuoteLink() {
  return business.whatsappLink(
    "Olá! Quero alugar uma caçamba. Endereço da entrega: ___ / Tipo de material: ___"
  );
}

export function addressOneLine() {
  const { registeredOffice: addr } = business;
  return `${addr.street}, ${addr.locality}, ${addr.state}`;
}
