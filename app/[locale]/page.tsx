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
  MessageCircle,
  Zap,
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
      {/* Hero — Image-first, photo background */}
      <Section
        bg="none"
        py="lg"
        className="relative overflow-hidden min-h-[500px] sm:min-h-[600px] flex items-center"
      >
        {/* Truck photo background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/truck-orange.jpg')",
            backgroundPosition: "center right",
          }}
        />

        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-slate-900/40" />

        <Container className="relative z-10">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-orange-600 text-white px-4 py-2 rounded-full mb-6 text-sm font-semibold">
              <Star size={16} className="fill-current" />
              Mais de 15 anos de confiança
            </div>

            <h1 className="text-5xl sm:text-6xl font-bold mb-4 leading-tight text-white">
              {t.home.hero.headline}
            </h1>

            <p className="text-xl sm:text-2xl text-orange-100 mb-8 max-w-2xl">
              {t.home.hero.subheadline}
            </p>

            {/* Urgency/trust stats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8 max-w-lg">
              <div>
                <p className="text-3xl font-bold text-orange-400">500+</p>
                <p className="text-sm text-orange-100">Obras atendidas</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-orange-400">24h</p>
                <p className="text-sm text-orange-100">Resposta rápida</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-orange-400">4.7★</p>
                <p className="text-sm text-orange-100">Google</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="whatsapp"
                size="lg"
                href={whatsappQuoteLink()}
                external
              >
                <MessageCircle size={20} />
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

      {/* Services — Visual cards with imagery emphasis */}
      <Section bg="white" py="lg">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-slate-900">
              {t.home.services.title}
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              {t.home.services.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Service 1: Container */}
            <div className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300">
              {/* Image with overlay */}
              <div
                className="relative h-64 bg-cover bg-center overflow-hidden"
                style={{
                  backgroundImage: "url('/truck-orange.jpg')",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
              </div>

              <div className="p-8 bg-white relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="inline-block bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-semibold mb-3">
                      Estacionário
                    </span>
                    <h3 className="text-2xl font-bold text-slate-900">
                      {t.home.services.container.name}
                    </h3>
                  </div>
                </div>

                <p className="text-slate-700 mb-4 leading-relaxed">
                  {t.home.services.container.description}
                </p>

                <div className="bg-slate-50 p-4 rounded-lg border-l-4 border-orange-600">
                  <p className="text-sm text-slate-600">
                    <span className="font-semibold text-slate-900">Capacidade:</span>{" "}
                    {t.home.services.container.capacity}
                  </p>
                </div>

                <button className="mt-6 w-full bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors">
                  Solicitar orçamento
                </button>
              </div>
            </div>

            {/* Service 2: Mobile */}
            <div className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300">
              {/* Gradient background for mobile service */}
              <div className="relative h-64 bg-gradient-to-br from-blue-600 to-orange-600 overflow-hidden flex items-center justify-center">
                <Truck size={120} className="text-white opacity-40" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
              </div>

              <div className="p-8 bg-white relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold mb-3">
                      Flexível
                    </span>
                    <h3 className="text-2xl font-bold text-slate-900">
                      {t.home.services.mobile.name}
                    </h3>
                  </div>
                </div>

                <p className="text-slate-700 mb-4 leading-relaxed">
                  {t.home.services.mobile.description}
                </p>

                <div className="bg-slate-50 p-4 rounded-lg border-l-4 border-blue-600">
                  <p className="text-sm text-slate-600">
                    <span className="font-semibold text-slate-900">Capacidade:</span>{" "}
                    {t.home.services.mobile.capacity}
                  </p>
                </div>

                <button className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                  Solicitar orçamento
                </button>
              </div>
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


      {/* Why us — Competitive advantage */}
      <Section bg="none" py="lg" className="bg-slate-900">
        <Container>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-center text-white">
            {t.home.whyUs.title}
          </h2>

          <p className="text-center text-slate-300 mb-12 max-w-2xl mx-auto text-lg">
            Somos diferentes porque colocamos você em primeiro lugar
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {t.home.whyUs.reasons.map((reason, idx) => (
              <div
                key={idx}
                className="relative group bg-gradient-to-br from-slate-800 to-slate-700 p-6 rounded-lg border border-slate-700 hover:border-orange-600 transition-all"
              >
                {/* Number badge */}
                <div className="absolute -top-4 -right-4 w-10 h-10 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                  {idx + 1}
                </div>

                <Zap className="w-8 h-8 text-orange-400 mb-4" />

                <p className="text-white leading-relaxed text-sm">{reason}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Reviews — Social proof with strong visual */}
      <Section bg="white" py="lg">
        <Container>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-900 px-4 py-2 rounded-full mb-4">
              <Star size={18} className="fill-current" />
              <span className="font-semibold">{business.rating} estrelas no Google</span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-slate-900">
              {t.home.reviews.title}
            </h2>

            <p className="text-slate-600 text-lg">
              {t.home.reviews.googleLabel}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {[
              "Qualidade no atendimento e bom preço. Indico.",
              "Atendimento e qualidade na prestação de serviços",
              "Ótimo serviço... Parabéns",
            ].map((review, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow border-l-4 border-orange-600"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                <p className="text-slate-700 text-lg italic leading-relaxed">
                  "{review}"
                </p>

                <div className="mt-4 pt-4 border-t border-slate-200">
                  <p className="text-sm text-slate-600 font-medium">
                    Cliente verificado
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-orange-600 to-red-700 text-white rounded-2xl p-8 text-center shadow-lg">
            <h3 className="text-2xl font-bold mb-4">Vire você também um cliente Solução</h3>
            <p className="mb-6 text-orange-100 max-w-2xl mx-auto text-lg">
              Junte-se a mais de 500 obras satisfeitas. Atendimento rápido, qualidade garantida.
            </p>

            <Button
              variant="secondary"
              size="lg"
              href={business.googleBusinessUrl}
              external
            >
              Deixar avaliação no Google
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
