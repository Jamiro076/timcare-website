'use client';

import AnimatedImage from '@/components/AnimatedImage';
import ScrollSection from '@/components/ScrollSection';

export default function Aanbod() {
  return (
    <main className="min-h-screen py-8 md:py-12 bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollSection>
          <div className="mb-12">
            <h1 className="text-3xl md:text-4xl font-semibold text-sage-800 mb-4">
              Ons aanbod
            </h1>
            <p className="text-lg text-sage-700 max-w-3xl leading-relaxed">
              TimCare biedt professionele ambulante begeleiding voor jongeren en gezinnen. Onze begeleiding vindt plaats op school, thuis en in de wijk, waarbij we werken vanuit een systeemgerichte en oplossingsgerichte benadering.
            </p>
          </div>
        </ScrollSection>

        <div className="space-y-6 md:space-y-8">
          <ScrollSection>
            <section className="bg-white rounded-lg shadow-sm border border-warm-100 overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                <div className="relative h-64 md:h-auto">
                  <AnimatedImage
                    src="/images/school-2.webp"
                    alt="Begeleider helpt leerling op school met opdracht"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <h2 className="text-2xl font-semibold text-warm-700 mb-4">
                    Ambulante begeleiding op school
                  </h2>
                  <p className="text-sage-700 leading-relaxed mb-3">
                    Onze begeleiders komen naar de school van de jongere om ondersteuning te bieden in de onderwijsomgeving. We werken intensief samen met leerkrachten, mentoren en zorgcoördinatoren om de leerling optimaal te ondersteunen.
                  </p>
                  <p className="text-sage-700 leading-relaxed mb-3">
                    De begeleiding op school richt zich op het versterken van schoolse vaardigheden, het verbeteren van de concentratie en het ontwikkelen van sociale vaardigheden in de klas. We ondersteunen bij het plannen en organiseren van schoolwerk, het aangaan van contacten met klasgenoten en het omgaan met uitdagingen in de schoolse setting.
                  </p>
                  <p className="text-sage-700 leading-relaxed">
                    Door aanwezig te zijn op school, kunnen we direct inspelen op situaties die zich voordoen en kunnen we samen met het onderwijs team werken aan een passende aanpak voor de leerling.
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
                    src="/images/kitchen-2.webp"
                    alt="Gezin en begeleider praten samen aan tafel thuis"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6 md:p-8 order-1 md:order-2">
                  <h2 className="text-2xl font-semibold text-warm-700 mb-4">
                    Ambulante begeleiding thuis
                  </h2>
                  <p className="text-sage-700 leading-relaxed mb-3">
                    Thuisbegeleiding vindt plaats in de natuurlijke omgeving van het gezin. We werken systeemgericht, waarbij we het hele gezin betrekken bij de begeleiding. Onze aanpak richt zich op het versterken van de gezinsdynamiek en het verbeteren van de communicatie binnen het gezin.
                  </p>
                  <p className="text-sage-700 leading-relaxed mb-3">
                    We ondersteunen ouders en verzorgers bij opvoedingsvragen, het creëren van structuur en dagelijkse routines, en het omgaan met uitdagingen in de opvoeding. Door oplossingsgericht te werken, helpen we gezinnen om zelfredzaamheid te ontwikkelen en duurzame oplossingen te vinden voor de situaties waar ze tegenaan lopen.
                  </p>
                  <p className="text-sage-700 leading-relaxed">
                    De begeleiding thuis maakt het mogelijk om direct te observeren hoe interacties verlopen en om direct te kunnen interveniëren en ondersteunen waar nodig. We werken vanuit een presentiebenadering, waarbij we er gewoon zijn en meedoen met het dagelijks leven van het gezin.
                  </p>
                </div>
              </div>
            </section>
          </ScrollSection>

          <ScrollSection delay={0.2}>
            <section className="bg-white rounded-lg shadow-sm border border-warm-100 overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                <div className="relative h-64 md:h-auto">
                  <AnimatedImage
                    src="/images/neighborhood-2.webp"
                    alt="Jongeren en begeleider wandelen samen door de buurt"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <h2 className="text-2xl font-semibold text-warm-700 mb-4">
                    Ambulante begeleiding in de wijk
                  </h2>
                  <p className="text-sage-700 leading-relaxed mb-3">
                    Begeleiding in de wijk betekent dat we de jongere ondersteunen in zijn of haar eigen buurt en leefomgeving. We werken intensief samen met wijkteams en gemeenten om integrale ondersteuning te bieden die aansluit bij de lokale context en beschikbare voorzieningen.
                  </p>
                  <p className="text-sage-700 leading-relaxed mb-3">
                    We ondersteunen jongeren bij het opbouwen van een sociaal netwerk in de buurt, het vinden van passende vrijetijdsbesteding en het ontwikkelen van vaardigheden om zelfstandig te functioneren in de wijk. We begeleiden bij het maken van contacten, het deelnemen aan activiteiten en het opbouwen van relaties met buurtgenoten en leeftijdsgenoten.
                  </p>
                  <p className="text-sage-700 leading-relaxed">
                    Door aanwezig te zijn in de wijk, kunnen we jongeren helpen om hun plek te vinden in de gemeenschap en om gebruik te maken van de mogelijkheden die de buurt biedt. We werken samen met lokale partners zoals sportclubs, buurthuizen en andere voorzieningen om een breed netwerk van ondersteuning te creëren.
                  </p>
                </div>
              </div>
            </section>
          </ScrollSection>

          <ScrollSection delay={0.3}>
            <section className="bg-warm-50 p-6 md:p-8 rounded-lg border border-warm-200">
              <h2 className="text-2xl font-semibold text-warm-700 mb-4">
                Integrale aanpak
              </h2>
              <p className="text-sage-700 leading-relaxed mb-3">
                Onze ambulante begeleiding op school, thuis en in de wijk vormt een integrale aanpak waarbij we de verschillende leefdomeinen van de jongere met elkaar verbinden. We zorgen voor goede afstemming tussen de verschillende contexten en werken samen met alle betrokken partijen.
              </p>
              <p className="text-sage-700 leading-relaxed">
                Door op meerdere plekken aanwezig te zijn, kunnen we een compleet beeld krijgen van de situatie van de jongere en het gezin, en kunnen we effectief ondersteunen bij het versterken van zelfredzaamheid en het ontwikkelen van vaardigheden die nodig zijn voor een positieve ontwikkeling.
              </p>
            </section>
          </ScrollSection>
        </div>
      </div>
    </main>
  );
}
