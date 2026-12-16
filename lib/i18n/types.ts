export type Dictionary = {
  meta: {
    pageTitle: string;
    pageDescription: string;
  };
  home: {
    hero: {
      headline: string;
      subheadline: string;
      cta_whatsapp: string;
      cta_call: string;
    };
    howItWorks: {
      title: string;
      steps: Array<{
        number: string;
        title: string;
        description: string;
      }>;
    };
    services: {
      title: string;
      subtitle: string;
      container: {
        name: string;
        description: string;
        capacity: string;
      };
      mobile: {
        name: string;
        description: string;
        capacity: string;
      };
    };
    whatFits: {
      title: string;
      canGo: string[];
      cannotGo: string[];
    };
    pricing: {
      title: string;
      startingFrom: string;
      price: string;
      payment: {
        label: string;
        methods: string[];
      };
    };
    whyUs: {
      title: string;
      reasons: string[];
    };
    reviews: {
      title: string;
      cta: string;
      googleLabel: string;
    };
    location: {
      title: string;
      serviceArea: string;
      hours: string;
      hoursDetail: {
        weekdays: string;
        saturday: string;
        sunday: string;
      };
    };
  };
};
