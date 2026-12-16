import { getDictionary, isLocale, locales } from "@/lib/i18n";
import { business, whatsappQuoteLink } from "@/lib/business";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import {
  Truck,
  CheckCircle,
  XCircle,
  MapPin,
  Clock,
  Phone,
  Star,
  ArrowRight,
} from "lucide-react";

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;

  if (!isLocale(raw)) {
    notFound();
  }

  const locale = raw;
  const t = getDictionary(locale);

  return (
    <>
      {/* Hero */}
      <Section
        bg="none"
        py="lg"
        className="bg-gradient-to-b from-slate-900 to-slate-800 text-white relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,...')]" />
        </div>

        <Container className="relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4 leading-tight">
              {t.home.hero.headline}
            </h1>
            <p className="text-xl text-slate-100 mb-8">
              {t.home.hero.subheadline}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="whatsapp"
                size="lg"
                href={whatsappQuoteLink()}
                external
              >
                {t.home.hero.cta_whatsapp}
              </Button>
              <Button variant="secondary" size="lg" href={`tel:${business.phone.landline.href.split(":")[1]}`}>
                <Phone size={20} />
                {t.home.hero.cta_call}
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* How it works */}
      <Section bg="slate" py="lg">
        <Container>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-center text-red-700">
            {t.home.howItWorks.title}
          </h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            Rápido, fácil e confiável. Assim funciona.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.home.howItWorks.steps.map((step, idx) => (
              <div key={idx} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-orange-600 text-white rounded-full mb-4 text-lg font-bold">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Services */}
      <Section bg="white" py="lg">
        <Container>
          <h2 className="text-3xl sm:text-4xl font-bold mb-2 text-center text-red-700">
            {t.home.services.title}
          </h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            {t.home.services.subtitle}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border-2 border-slate-200 rounded-lg p-6 hover:border-orange-600 transition-colors">
              <Truck className="w-12 h-12 text-orange-600 mb-4" />
              <h3 className="text-xl font-bold mb-2">
                {t.home.services.container.name}
              </h3>
              <p className="text-slate-600 mb-4">
                {t.home.services.container.description}
              </p>
              <p className="text-sm text-slate-500">
                {t.home.services.container.capacity}
              </p>
            </div>

            <div className="border-2 border-slate-200 rounded-lg p-6 hover:border-orange-600 transition-colors">
              <Truck className="w-12 h-12 text-orange-600 mb-4" />
              <h3 className="text-xl font-bold mb-2">
                {t.home.services.mobile.name}
              </h3>
              <p className="text-slate-600 mb-4">
                {t.home.services.mobile.description}
              </p>
              <p className="text-sm text-slate-500">
                {t.home.services.mobile.capacity}
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* What fits */}
      <Section bg="slate" py="lg">
        <Container>
          <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center text-red-700">
            {t.home.whatFits.title}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-green-700 mb-6 flex items-center gap-2">
                <CheckCircle size={24} />
                Pode ir
              </h3>
              <ul className="space-y-3">
                {t.home.whatFits.canGo.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle
                      size={20}
                      className="text-green-600 flex-shrink-0 mt-1"
                    />
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold text-red-700 mb-6 flex items-center gap-2">
                <XCircle size={24} />
                Não pode ir
              </h3>
              <ul className="space-y-3">
                {t.home.whatFits.cannotGo.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <XCircle
                      size={20}
                      className="text-red-600 flex-shrink-0 mt-1"
                    />
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      {/* Pricing */}
      <Section bg="white" py="lg">
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-red-700">
              {t.home.pricing.title}
            </h2>

            <div className="bg-orange-600 text-white rounded-lg p-8 mb-8">
              <p className="text-lg mb-2">{t.home.pricing.startingFrom}</p>
              <p className="text-5xl font-bold mb-4">{t.home.pricing.price}</p>
              <p className="text-orange-100">Por dia ou locação com prazo</p>
            </div>

            <div className="text-left">
              <h3 className="font-bold text-lg mb-4">
                {t.home.pricing.payment.label}
              </h3>
              <ul className="space-y-2">
                {t.home.pricing.payment.methods.map((method, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle size={20} className="text-green-600" />
                    <span>{method}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      {/* Why us */}
      <Section bg="slate" py="lg">
        <Container>
          <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center text-red-700">
            {t.home.whyUs.title}
          </h2>

          <div className="max-w-3xl mx-auto space-y-4">
            {t.home.whyUs.reasons.map((reason, idx) => (
              <div key={idx} className="flex items-start gap-4 bg-white p-4 rounded-lg">
                <Star className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                <p className="text-slate-700">{reason}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Reviews */}
      <Section bg="white" py="lg">
        <Container>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-center text-red-700">
            {t.home.reviews.title}
          </h2>
          <p className="text-center text-slate-600 mb-8">
            {t.home.reviews.googleLabel}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {[
              "Qualidade no atendimento e bom preço. Indico.",
              "Atendimento e qualidade na prestação de serviços",
              "Ótimo serviço... Parabéns",
            ].map((review, idx) => (
              <div key={idx} className="bg-slate-50 p-6 rounded-lg border border-slate-200">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-slate-700 italic">"{review}"</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button
              variant="primary"
              size="lg"
              href={business.googleBusinessUrl}
              external
            >
              {t.home.reviews.cta}
              <ArrowRight size={20} />
            </Button>
          </div>
        </Container>
      </Section>

      {/* Location */}
      <Section bg="slate" py="lg">
        <Container>
          <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center text-red-700">
            {t.home.location.title}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                <MapPin size={24} className="text-orange-600" />
                Localização
              </h3>

              <div className="space-y-4 mb-6">
                <div>
                  <p className="font-semibold text-slate-900">Endereço</p>
                  <p className="text-slate-700">
                    {business.registeredOffice.street}
                  </p>
                  <p className="text-slate-700">
                    {business.registeredOffice.locality}, {business.registeredOffice.state} -{" "}
                    {business.registeredOffice.postalCode}
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-slate-900">Área de atendimento</p>
                  <p className="text-slate-700">{t.home.location.serviceArea}</p>
                </div>
              </div>

              <Button
                variant="primary"
                href={business.mapDirectionsUrl}
                external
              >
                Ver no Google Maps
              </Button>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                <Clock size={24} className="text-orange-600" />
                Horários
              </h3>

              <div className="space-y-3 bg-white p-4 rounded-lg">
                <div>
                  <p className="font-semibold text-slate-900">
                    {t.home.location.hoursDetail.weekdays}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-slate-900">
                    {t.home.location.hoursDetail.saturday}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-slate-900">
                    {t.home.location.hoursDetail.sunday}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <p className="font-semibold mb-3">Ligue agora</p>
                <div className="space-y-2">
                  <Button
                    variant="secondary"
                    href={`tel:${business.phone.landline.href.split(":")[1]}`}
                    className="w-full"
                  >
                    <Phone size={20} />
                    {business.phone.landline.display}
                  </Button>
                  <Button
                    variant="whatsapp"
                    href={business.phone.whatsapp.href}
                    external
                    className="w-full"
                  >
                    WhatsApp: {business.phone.whatsapp.display}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
