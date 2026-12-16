import type { Dictionary } from "./types";

export const pt: Dictionary = {
  meta: {
    pageTitle: "Solução - Aluguel de Caçamba e Container em Araguaína",
    pageDescription:
      "Aluguel de caçamba e container de entulho em Araguaína, TO. Mais de 15 anos de experiência. A partir de R$ 280. Entrega rápida e atendimento direto.",
  },
  home: {
    hero: {
      headline: "Aluguel de caçamba e container em Araguaína",
      subheadline: "Mais de 15 anos entregando no seu endereço. A partir de R$ 280.",
      cta_whatsapp: "Pedir pelo WhatsApp",
      cta_call: "Ligar agora",
    },
    howItWorks: {
      title: "Como funciona",
      steps: [
        {
          number: "1",
          title: "Você nos envia o endereço e o tipo de material",
          description: "Mande uma mensagem pelo WhatsApp ou ligue. A gente responde na hora.",
        },
        {
          number: "2",
          title: "Entregamos a caçamba no seu endereço",
          description: "Nosso caminhão poliguindaste deixa a caçamba pronta para usar.",
        },
        {
          number: "3",
          title: "Você retira quando encher",
          description: "Ligou, pediu, voltamos buscar. Sem pressa, sem taxa extra.",
        },
      ],
    },
    services: {
      title: "Tamanhos e serviços",
      subtitle: "Escolha a caçamba que cabe no seu orçamento e na sua obra",
      container: {
        name: "Container estacionário 5 m³",
        description: "Deixamos estacionado no seu endereço pelo tempo que precisar.",
        capacity: "Cabe entulho de pequenas e médias obras.",
      },
      mobile: {
        name: "Caçamba móvel",
        description: "Caminhão poliguindaste leva e traz quando você pedir.",
        capacity: "Flexível: você decide o tamanho pela necessidade.",
      },
    },
    whatFits: {
      title: "O que pode e o que não pode ir na caçamba",
      canGo: [
        "Tijolo, telha, bloco",
        "Madeira e sobra de obras",
        "Gesso, argamassa seca, terra",
        "Vidro, plástico, metal",
        "Móvel velho, estofado",
      ],
      cannotGo: [
        "Lixo comum (plástico fino, latas, garrafas)",
        "Material tóxico ou químico",
        "Óleo ou tinta líquida",
        "Eletrodoméstico grande sem desmonte",
        "Pneu, bateria (exigem coleta especial)",
      ],
    },
    pricing: {
      title: "Preço e formas de pagamento",
      startingFrom: "A partir de",
      price: "R$ 280,00",
      payment: {
        label: "Aceitamos:",
        methods: ["Dinheiro", "Pix", "Cartão de crédito (até 2x)"],
      },
    },
    whyUs: {
      title: "Por que escolher a Solução",
      reasons: [
        "Mais de 15 anos de experiência — a gente entende de obra",
        "Frota própria — caminhões e caçambas da marca Solução",
        "Atendimento direto — fala com quem resolve",
        "Resposta rápida — no mesmo dia você tem orçamento",
        "Cobrimos toda a região norte do Brasil",
      ],
    },
    reviews: {
      title: "Avaliações de quem usa",
      cta: "Avalie a gente no Google",
      googleLabel: "Baseadas em avaliações reais do Google",
    },
    location: {
      title: "Onde estamos",
      serviceArea: "Araguaína e toda região norte do Brasil",
      hours: "Horário de funcionamento",
      hoursDetail: {
        weekdays: "Segunda a sexta: 7h às 17h",
        saturday: "Sábado: 7h às 11h",
        sunday: "Domingo: Fechado",
      },
    },
  },
};
