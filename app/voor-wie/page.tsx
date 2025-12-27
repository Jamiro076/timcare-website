'use client';

import AnimatedImage from '@/components/AnimatedImage';
import ScrollSection from '@/components/ScrollSection';

export default function VoorWie() {
  return (
    <main className="min-h-screen py-8 md:py-12 bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollSection>
          <div className="mb-12">
            <h1 className="text-3xl md:text-4xl font-semibold text-sage-800 mb-4">
              Voor wie
            </h1>
            <p className="text-lg text-sage-700 max-w-3xl leading-relaxed">
              TimCare biedt ambulante begeleiding voor jongeren, gezinnen en professionals. Onze begeleiding is geschikt voor verschillende situaties waarbij ondersteuning nodig is bij de ontwikkeling van vaardigheden en het versterken van zelfredzaamheid.
            </p>
          </div>
        </ScrollSection>

        <div className="space-y-6 md:space-y-8">
          <ScrollSection>
            <section className="bg-white rounded-lg shadow-sm border border-warm-100 overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                <div className="relative h-64 md:h-auto">
                  <AnimatedImage
                    src="/images/support-2.webp"
                    alt="Begeleider luistert aandachtig naar jongere"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <h2 className="text-2xl font-semibold text-warm-700 mb-4">
                    Voor jongeren
                  </h2>
                  <p className="text-sage-700 leading-relaxed mb-3">
                    Onze ambulante begeleiding is geschikt voor jongeren die ondersteuning nodig hebben bij hun ontwikkeling. Dit kan gaan om jongeren die moeite hebben met sociale vaardigheden, schoolse vaardigheden, het omgaan met emoties, of het vinden van hun plek in de maatschappij.
                  </p>
                  <p className="text-sage-700 leading-relaxed mb-3">
                    We werken met jongeren die baat hebben bij begeleiding op school, thuis of in de wijk. Onze aanpak richt zich op het versterken van zelfredzaamheid en het ontwikkelen van vaardigheden die nodig zijn voor een positieve ontwikkeling. We ondersteunen jongeren bij het maken van keuzes, het omgaan met uitdagingen en het opbouwen van een toekomstperspectief.
                  </p>
                  <p className="text-sage-700 leading-relaxed">
                    Onze begeleiding is geschikt voor jongeren van verschillende leeftijden en met verschillende achtergronden. We werken cultuur-sensitief en passen onze aanpak aan op de specifieke behoeften en situatie van elke jongere.
                  </p>
                </div>
              </div>
            </section>
          </ScrollSection>

          <ScrollSection delay={0.1}>
            <section className="bg-white rounded-lg shadow-sm border border-warm-100 overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                <div className="relative h-64 md:h-auto order-2 md:order-1">
                  <AnimatedImage
                    src="/images/family-1.webp"
                    alt="Gezin praat met begeleider in vertrouwde omgeving"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6 md:p-8 order-1 md:order-2">
                  <h2 className="text-2xl font-semibold text-warm-700 mb-4">
                    Voor ouders en verzorgers
                  </h2>
                  <p className="text-sage-700 leading-relaxed mb-3">
                    Ouders en verzorgers kunnen bij TimCare terecht voor ondersteuning bij opvoedingsvragen en uitdagingen in het gezin. We bieden systeemgerichte begeleiding waarbij we het hele gezin betrekken bij de ondersteuning.
                  </p>
                  <p className="text-sage-700 leading-relaxed mb-3">
                    We ondersteunen ouders bij het versterken van opvoedvaardigheden, het verbeteren van de communicatie binnen het gezin, en het creëren van structuur en dagelijkse routines. We werken oplossingsgericht en helpen gezinnen om zelfredzaamheid te ontwikkelen en duurzame oplossingen te vinden voor de situaties waar ze tegenaan lopen.
                  </p>
                  <p className="text-sage-700 leading-relaxed">
                    Onze begeleiding thuis maakt het mogelijk om direct te observeren hoe interacties verlopen en om direct te kunnen ondersteunen waar nodig. We werken vanuit een presentiebenadering, waarbij we er zijn in het dagelijks leven van het gezin en meedoen met wat er gebeurt.
                  </p>
                </div>
              </div>
            </section>
          </ScrollSection>

          <ScrollSection delay={0.2}>
            <section className="bg-white p-6 md:p-8 rounded-lg shadow-sm border border-warm-100">
              <h2 className="text-2xl font-semibold text-warm-700 mb-4">
                Voor scholen en onderwijsinstellingen
              </h2>
              <p className="text-sage-700 leading-relaxed mb-3">
                Scholen en onderwijsinstellingen kunnen bij TimCare terecht voor ambulante begeleiding van leerlingen die extra ondersteuning nodig hebben. We werken intensief samen met leerkrachten, mentoren en zorgcoördinatoren om leerlingen optimaal te ondersteunen in de schoolomgeving.
              </p>
              <p className="text-sage-700 leading-relaxed mb-3">
                Onze begeleiders komen naar de school om ondersteuning te bieden bij schoolse vaardigheden, sociale vaardigheden en het omgaan met uitdagingen in de klas. We zorgen voor goede afstemming met het onderwijs team en dragen bij aan een passende aanpak voor de leerling.
              </p>
              <p className="text-sage-700 leading-relaxed">
                Door aanwezig te zijn op school, kunnen we direct inspelen op situaties die zich voordoen en kunnen we samen met het onderwijs werken aan een positieve ontwikkeling van de leerling. We zorgen voor goede informatie-uitwisseling en werken samen aan concrete doelen.
              </p>
            </section>
          </ScrollSection>

          <ScrollSection delay={0.3}>
            <section className="bg-warm-50 p-6 md:p-8 rounded-lg border border-warm-200">
              <h2 className="text-2xl font-semibold text-warm-700 mb-4">
                Voor wijkteams, gemeenten en ketenpartners
              </h2>
              <p className="text-sage-700 leading-relaxed mb-3">
                TimCare werkt intensief samen met wijkteams, gemeenten en andere ketenpartners om integrale ondersteuning te bieden aan jongeren en gezinnen. We dragen bij aan een samenhangende aanpak waarbij verschillende partijen samenwerken voor optimale ondersteuning.
              </p>
              <p className="text-sage-700 leading-relaxed mb-3">
                We zorgen voor goede afstemming en informatie-uitwisseling met alle betrokken partijen, zodat iedereen op de hoogte is van de voortgang en kan bijdragen aan de ondersteuning. We werken samen aan concrete doelen en zorgen voor een warme overdracht wanneer dat nodig is.
              </p>
              <p className="text-sage-700 leading-relaxed">
                Onze ambulante begeleiding in de wijk maakt het mogelijk om jongeren te ondersteunen in hun eigen buurt en leefomgeving. We werken samen met lokale partners en voorzieningen om een breed netwerk van ondersteuning te creëren dat aansluit bij de lokale context.
              </p>
            </section>
          </ScrollSection>
        </div>
      </div>
    </main>
  );
}
