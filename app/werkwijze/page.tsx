'use client';

import AnimatedImage from '@/components/AnimatedImage';
import ScrollSection from '@/components/ScrollSection';

export default function Werkwijze() {
  return (
    <main className="min-h-screen py-8 md:py-12 bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollSection>
          <div className="mb-12">
            <h1 className="text-3xl md:text-4xl font-semibold text-sage-800 mb-4">
              Onze werkwijze
            </h1>
            <p className="text-lg text-sage-700 max-w-3xl leading-relaxed">
              TimCare werkt vanuit een presentiebenadering met een systeemgerichte en oplossingsgerichte methodiek. Onze begeleiding is maatwerk en wordt afgestemd op de specifieke situatie en behoeften van de jongere en het gezin.
            </p>
          </div>
        </ScrollSection>

        <div className="space-y-6 md:space-y-8">
          <ScrollSection>
            <section className="bg-white rounded-lg shadow-sm border border-warm-100 overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                <div className="relative h-64 md:h-auto">
                  <AnimatedImage
                    src="/images/kitchen-3.webp"
                    alt="Begeleider en gezin drinken thee en praten samen"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <h2 className="text-2xl font-semibold text-warm-700 mb-4">
                    Intake en kennismaking
                  </h2>
                  <p className="text-sage-700 leading-relaxed mb-3">
                    Het traject begint met een uitgebreide intake waarbij we kennismaken met de jongere, het gezin en andere betrokkenen. Tijdens deze intake bespreken we de hulpvraag, de achtergrond van de situatie en de verwachtingen van alle partijen.
                  </p>
                  <p className="text-sage-700 leading-relaxed mb-3">
                    We nemen de tijd om een goed beeld te krijgen van de krachten en mogelijkheden van de jongere en het gezin, maar ook van de uitdagingen waar ze tegenaan lopen. We luisteren naar ieders perspectief en zorgen ervoor dat iedereen zich gehoord voelt.
                  </p>
                  <p className="text-sage-700 leading-relaxed">
                    Tijdens de intake maken we ook kennis met de verschillende contexten waarin de jongere functioneert: school, thuis en de wijk. We bespreken welke partijen betrokken zijn en hoe we kunnen samenwerken voor optimale ondersteuning.
                  </p>
                </div>
              </div>
            </section>
          </ScrollSection>

          <ScrollSection delay={0.1}>
            <section className="bg-white rounded-lg shadow-sm border border-warm-100 overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                <div className="relative h-64 md:h-96 order-2 md:order-1">
                  <AnimatedImage
                    src="/images/school-3.webp"
                    alt="Begeleider werkt samen met leerling op school"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6 md:p-8 order-1 md:order-2">
                  <h2 className="text-2xl font-semibold text-warm-700 mb-4">
                    Doelen stellen en plan van aanpak
                  </h2>
                  <p className="text-sage-700 leading-relaxed mb-3">
                    Na de intake stellen we samen met de jongere, het gezin en andere betrokkenen concrete en haalbare doelen op. Deze doelen worden geformuleerd in termen van wat de jongere en het gezin willen bereiken en welke vaardigheden ze willen ontwikkelen.
                  </p>
                  <p className="text-sage-700 leading-relaxed mb-3">
                    We werken oplossingsgericht, wat betekent dat we ons richten op wat er al goed gaat en wat er nog meer mogelijk is, in plaats van alleen te focussen op problemen. We maken een plan van aanpak dat aansluit bij de krachten en mogelijkheden van de jongere en het gezin.
                  </p>
                  <p className="text-sage-700 leading-relaxed">
                    Het plan van aanpak wordt regelmatig geëvalueerd en bijgesteld op basis van de voortgang en veranderende behoeften. We zorgen ervoor dat het plan realistisch en uitvoerbaar is, en dat het bijdraagt aan het versterken van zelfredzaamheid.
                  </p>
                </div>
              </div>
            </section>
          </ScrollSection>

          <ScrollSection delay={0.2}>
            <section className="bg-white p-6 md:p-8 rounded-lg shadow-sm border border-warm-100">
              <h2 className="text-2xl font-semibold text-warm-700 mb-4">
                Presentiebenadering en cultuur-sensitief handelen
              </h2>
              <p className="text-sage-700 leading-relaxed mb-3">
                Onze werkwijze is gebaseerd op de presentiebenadering, waarbij we fysiek aanwezig zijn in de leefomgeving van de jongere en het gezin. Door er te zijn, kunnen we direct observeren, meedoen en ondersteunen waar nodig. We bouwen vertrouwen door consistent aanwezig te zijn en door te laten zien dat we er zijn voor de jongere en het gezin.
              </p>
              <p className="text-sage-700 leading-relaxed mb-3">
                We werken cultuur-sensitief, wat betekent dat we respect hebben voor de culturele achtergrond, waarden en normen van elke jongere en elk gezin. We passen onze begeleiding aan op de specifieke culturele context en zorgen ervoor dat onze aanpak aansluit bij wat belangrijk is voor het gezin.
              </p>
              <p className="text-sage-700 leading-relaxed">
                Door cultuur-sensitief te handelen, kunnen we effectiever ondersteunen en kunnen we beter aansluiten bij de belevingswereld en de behoeften van de jongere en het gezin. We werken samen met het gezin om te ontdekken wat werkt binnen hun culturele context.
              </p>
            </section>
          </ScrollSection>

          <ScrollSection delay={0.3}>
            <section className="bg-white rounded-lg shadow-sm border border-warm-100 overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                <div className="relative h-64 md:h-auto">
                  <AnimatedImage
                    src="/images/neighborhood-3.webp"
                    alt="Begeleider en jongere bespreken samen wat werkt"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <h2 className="text-2xl font-semibold text-warm-700 mb-4">
                    Evaluatie en bijstelling
                  </h2>
                  <p className="text-sage-700 leading-relaxed mb-3">
                    Regelmatig evalueren we samen met de jongere, het gezin en andere betrokkenen de voortgang en de effectiviteit van de begeleiding. We bespreken wat er goed gaat, wat er nog aandacht nodig heeft en of de doelen nog steeds passend zijn.
                  </p>
                  <p className="text-sage-700 leading-relaxed mb-3">
                    Op basis van de evaluatie stellen we het plan van aanpak bij waar nodig. We blijven flexibel en kunnen snel inspelen op veranderende situaties of nieuwe behoeften. We zorgen ervoor dat de begeleiding altijd aansluit bij wat er op dat moment nodig is.
                  </p>
                  <p className="text-sage-700 leading-relaxed">
                    Tijdens de evaluatie kijken we ook naar het versterken van zelfredzaamheid: wat kan de jongere en het gezin al zelf, en waar hebben ze nog ondersteuning bij nodig? We werken toe naar een situatie waarin de jongere en het gezin zelfredzaam zijn en de begeleiding kan worden afgebouwd.
                  </p>
                </div>
              </div>
            </section>
          </ScrollSection>

          <ScrollSection delay={0.4}>
            <section className="bg-warm-50 p-6 md:p-8 rounded-lg border border-warm-200">
              <h2 className="text-2xl font-semibold text-warm-700 mb-4">
                Samenwerking en afronding
              </h2>
              <p className="text-sage-700 leading-relaxed mb-3">
                Gedurende het hele traject werken we intensief samen met onderwijs, wijkteams, gemeenten en andere ketenpartners. We zorgen voor goede afstemming en informatie-uitwisseling, zodat alle partijen op de hoogte zijn van de voortgang en kunnen bijdragen aan de ondersteuning.
              </p>
              <p className="text-sage-700 leading-relaxed">
                Wanneer de doelen zijn bereikt en de jongere en het gezin zelfredzaam zijn, ronden we de begeleiding af. We zorgen voor een warme overdracht naar eventuele andere ondersteuning en blijven beschikbaar voor vragen of ondersteuning in de toekomst.
              </p>
            </section>
          </ScrollSection>
        </div>
      </div>
    </main>
  );
}
