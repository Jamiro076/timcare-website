'use client';

import AnimatedImage from '@/components/AnimatedImage';
import ScrollSection from '@/components/ScrollSection';

export default function OverTimcare() {
  return (
    <main className="min-h-screen py-8 md:py-12 bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollSection>
          <div className="mb-12">
            <h1 className="text-3xl md:text-4xl font-semibold text-sage-800 mb-4">
              Over TimCare
            </h1>
            <p className="text-lg text-sage-700 max-w-3xl leading-relaxed">
              TimCare is een organisatie die gespecialiseerd is in ambulante begeleiding voor jongeren en gezinnen. Wij bieden professionele ondersteuning vanuit een presentiebenadering, waarbij we werken aan het versterken van zelfredzaamheid en het ontwikkelen van vaardigheden.
            </p>
          </div>
        </ScrollSection>

        <div className="space-y-6 md:space-y-8">
          <ScrollSection>
            <section className="bg-white rounded-lg shadow-sm border border-warm-100 overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                <div className="relative h-64 md:h-auto">
                  <AnimatedImage
                    src="/images/family-1.webp"
                    alt="TimCare team werkt met gezinnen en jongeren"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <h2 className="text-2xl font-semibold text-warm-700 mb-4">
                    Waarom TimCare bestaat
                  </h2>
                  <p className="text-sage-700 leading-relaxed mb-3">
                    TimCare is opgericht vanuit de overtuiging dat jongeren en gezinnen het beste geholpen worden in hun eigen omgeving. We geloven dat ambulante begeleiding, waarbij we naar de jongere en het gezin toekomen, effectiever is dan begeleiding in een instelling of op kantoor.
                  </p>
                  <p className="text-sage-700 leading-relaxed mb-3">
                    We zien dat jongeren en gezinnen vaak baat hebben bij ondersteuning die aansluit bij hun dagelijks leven en die rekening houdt met hun specifieke situatie en context. Door aanwezig te zijn op school, thuis en in de wijk, kunnen we direct ondersteunen waar nodig en kunnen we samenwerken met alle betrokken partijen.
                  </p>
                  <p className="text-sage-700 leading-relaxed">
                    TimCare richt zich op het versterken van zelfredzaamheid en het ontwikkelen van vaardigheden die nodig zijn voor een positieve ontwikkeling. We werken vanuit de krachten en mogelijkheden van de jongere en het gezin, en helpen hen om duurzame oplossingen te vinden voor de uitdagingen waar ze tegenaan lopen.
                  </p>
                </div>
              </div>
            </section>
          </ScrollSection>

          <ScrollSection delay={0.1}>
            <section className="bg-white p-6 md:p-8 rounded-lg shadow-sm border border-warm-100">
              <h2 className="text-2xl font-semibold text-warm-700 mb-4">
                Onze visie op jeugdhulpverlening
              </h2>
              <p className="text-sage-700 leading-relaxed mb-3">
                Onze visie op jeugdhulpverlening is gebaseerd op het principe dat jongeren en gezinnen het beste geholpen worden wanneer de ondersteuning aansluit bij hun natuurlijke omgeving en wanneer er wordt gewerkt vanuit hun krachten en mogelijkheden. We geloven in de kracht van ambulante begeleiding waarbij we naar de jongere en het gezin toekomen, in plaats van dat zij naar ons moeten komen.
              </p>
              <p className="text-sage-700 leading-relaxed mb-3">
                We werken vanuit een presentiebenadering, waarbij we fysiek aanwezig zijn in de leefomgeving van de jongere en het gezin. Door er te zijn, kunnen we direct observeren, meedoen en ondersteunen waar nodig. We bouwen vertrouwen door consistent aanwezig te zijn en door te laten zien dat we er zijn voor de jongere en het gezin.
              </p>
              <p className="text-sage-700 leading-relaxed mb-3">
                Onze visie is gebaseerd op systeemgericht werken, waarbij we het hele systeem rondom de jongere betrekken bij de begeleiding. We werken samen met ouders, school, wijkteams en andere betrokken partijen om integrale ondersteuning te bieden die aansluit bij de specifieke situatie en behoeften.
              </p>
              <p className="text-sage-700 leading-relaxed">
                We werken oplossingsgericht en cultuur-sensitief, waarbij we respect hebben voor de culturele achtergrond, waarden en normen van elke jongere en elk gezin. We passen onze begeleiding aan op de specifieke culturele context en zorgen ervoor dat onze aanpak aansluit bij wat belangrijk is voor het gezin.
              </p>
            </section>
          </ScrollSection>

          <ScrollSection delay={0.2}>
            <section className="bg-white p-6 md:p-8 rounded-lg shadow-sm border border-warm-100">
              <h2 className="text-2xl font-semibold text-warm-700 mb-4">
                Onze methodiek
              </h2>
              <p className="text-sage-700 leading-relaxed mb-3">
                TimCare werkt vanuit een combinatie van methodieken die bewezen effectief zijn in de jeugdhulpverlening. We combineren elementen uit de presentiebenadering, systeemgericht werken, oplossingsgerichte therapie en cultuur-sensitief handelen tot een integrale aanpak die aansluit bij de specifieke situatie en behoeften van elke jongere en elk gezin.
              </p>
              <p className="text-sage-700 leading-relaxed mb-3">
                We werken vanuit de krachten en mogelijkheden van de jongere en het gezin, en richten ons op het versterken van zelfredzaamheid en het ontwikkelen van vaardigheden. We maken concrete en haalbare doelen op en werken stap voor stap aan het bereiken van deze doelen.
              </p>
              <p className="text-sage-700 leading-relaxed">
                Onze methodiek is flexibel en kan worden aangepast op basis van de voortgang en veranderende behoeften. We zorgen voor regelmatige evaluatie en bijstelling van het plan van aanpak, zodat de begeleiding altijd aansluit bij wat er op dat moment nodig is.
              </p>
            </section>
          </ScrollSection>

          <ScrollSection delay={0.3}>
            <section className="bg-white p-6 md:p-8 rounded-lg shadow-sm border border-warm-100">
              <h2 className="text-2xl font-semibold text-warm-700 mb-4">
                Organisatiegegevens
              </h2>
              <div className="space-y-3 text-sage-700">
                <div>
                  <p className="font-medium text-sage-800">Organisatienaam</p>
                  <p>TimCare</p>
                </div>
                <div>
                  <p className="font-medium text-sage-800">Contactpersoon</p>
                  <p>Tim van Dijk</p>
                </div>
                <div>
                  <p className="font-medium text-sage-800">KvK-nummer</p>
                  <p>90986865</p>
                </div>
                <div>
                  <p className="font-medium text-sage-800">Bezoekadres</p>
                  <p>Chromietdijk 99</p>
                  <p>4706 BJ Roosendaal</p>
                </div>
                <div>
                  <p className="font-medium text-sage-800">Telefoon</p>
                  <a href="tel:0624456273" className="text-warm-600 hover:text-warm-700">
                    06-24456273
                  </a>
                </div>
                <div>
                  <p className="font-medium text-sage-800">E-mail</p>
                  <a href="mailto:info@timcare.nl" className="text-warm-600 hover:text-warm-700">
                    info@timcare.nl
                  </a>
                </div>
              </div>
            </section>
          </ScrollSection>

          <ScrollSection delay={0.4}>
            <section className="bg-warm-50 p-6 md:p-8 rounded-lg border border-warm-200">
              <h2 className="text-2xl font-semibold text-warm-700 mb-4">
                Samenwerking en netwerk
              </h2>
              <p className="text-sage-700 leading-relaxed mb-3">
                TimCare werkt intensief samen met onderwijs, wijkteams, gemeenten en andere ketenpartners om integrale ondersteuning te bieden aan jongeren en gezinnen. We zorgen voor goede afstemming en informatie-uitwisseling, zodat alle partijen op de hoogte zijn van de voortgang en kunnen bijdragen aan de ondersteuning.
              </p>
              <p className="text-sage-700 leading-relaxed">
                We zijn onderdeel van een breed netwerk van professionals en organisaties die zich inzetten voor de ondersteuning van jongeren en gezinnen. We werken samen aan concrete doelen en zorgen voor een warme overdracht wanneer dat nodig is, zodat de ondersteuning naadloos kan worden voortgezet.
              </p>
            </section>
          </ScrollSection>
        </div>
      </div>
    </main>
  );
}
