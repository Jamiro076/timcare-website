'use client';

import AnimatedImage from '@/components/AnimatedImage';
import AnimatedButton from '@/components/AnimatedButton';
import ScrollSection from '@/components/ScrollSection';

export default function Home() {
  return (
    <main className="min-h-screen">
      <section className="py-12 md:py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <ScrollSection>
              <div>
                <h1 className="text-3xl md:text-5xl font-semibold text-sage-800 mb-6">
                  TimCare
                </h1>
                <p className="text-lg md:text-xl text-sage-700 leading-relaxed mb-4">
                  Professionele ambulante begeleiding voor jongeren en gezinnen op school, thuis en in de wijk.
                </p>
                <p className="text-sage-700 leading-relaxed">
                  Wij bieden systeemgerichte, oplossingsgerichte begeleiding vanuit een presentiebenadering, waarbij we samenwerken met onderwijs, wijkteams en gemeenten.
                </p>
              </div>
            </ScrollSection>
            <ScrollSection delay={0.2}>
              <div className="relative h-64 md:h-96 rounded-lg overflow-hidden shadow-lg">
                <AnimatedImage
                  src="/images/support-1.webp"
                  alt="Begeleider praat met jongere in vertrouwde omgeving"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </ScrollSection>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollSection>
            <div className="mb-12 text-center">
              <h2 className="text-2xl md:text-3xl font-semibold text-sage-800 mb-4">
                Onze missie en visie
              </h2>
              <p className="text-sage-700 max-w-3xl mx-auto leading-relaxed">
                TimCare gelooft in de kracht van ambulante begeleiding waarbij we jongeren en gezinnen ondersteunen in hun eigen omgeving. Onze visie is gebaseerd op het versterken van zelfredzaamheid en het creëren van duurzame oplossingen binnen het natuurlijke systeem van de jongere.
              </p>
            </div>
          </ScrollSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12">
            <ScrollSection delay={0.1}>
              <div className="bg-white rounded-lg shadow-sm border border-warm-100 overflow-hidden">
                <div className="relative h-48">
                  <AnimatedImage
                    src="/images/school-1.webp"
                    alt="Begeleiding op school met leerling en leraar"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-warm-700 mb-3">
                    Ambulante begeleiding op school
                  </h3>
                  <p className="text-sage-700 text-sm">
                    Intensieve samenwerking met onderwijsinstellingen voor ondersteuning van leerlingen in de schoolomgeving.
                  </p>
                </div>
              </div>
            </ScrollSection>

            <ScrollSection delay={0.2}>
              <div className="bg-white rounded-lg shadow-sm border border-warm-100 overflow-hidden">
                <div className="relative h-48">
                  <AnimatedImage
                    src="/images/kitchen-1.webp"
                    alt="Gezin aan tafel thuis met begeleider"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-warm-700 mb-3">
                    Begeleiding thuis
                  </h3>
                  <p className="text-sage-700 text-sm">
                    Systeemgerichte begeleiding voor gezinnen in de thuissituatie, gericht op het versterken van opvoedvaardigheden.
                  </p>
                </div>
              </div>
            </ScrollSection>

            <ScrollSection delay={0.3}>
              <div className="bg-white rounded-lg shadow-sm border border-warm-100 overflow-hidden">
                <div className="relative h-48">
                  <AnimatedImage
                    src="/images/neighborhood-1.webp"
                    alt="Jongeren lopen samen door de wijk"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-warm-700 mb-3">
                    Begeleiding in de wijk
                  </h3>
                  <p className="text-sage-700 text-sm">
                    Samenwerking met wijkteams en gemeenten voor integrale ondersteuning in de buurt.
                  </p>
                </div>
              </div>
            </ScrollSection>
          </div>

          <ScrollSection delay={0.4}>
            <div className="bg-warm-50 p-6 md:p-8 rounded-lg border border-warm-200">
              <h3 className="text-2xl font-semibold text-warm-700 mb-4">
                Onze doelgroep
              </h3>
              <p className="text-sage-700 leading-relaxed mb-4">
                TimCare richt zich op jongeren en gezinnen die ondersteuning nodig hebben bij het ontwikkelen van vaardigheden, het versterken van zelfredzaamheid en het verbeteren van de gezinsdynamiek. Wij werken met jongeren die begeleiding nodig hebben op het gebied van sociale vaardigheden, schoolse vaardigheden, dagelijkse structuur en gezinsrelaties.
              </p>
              <p className="text-sage-700 leading-relaxed">
                Onze begeleiding is geschikt voor gezinnen die te maken hebben met opvoedingsvragen, communicatieproblemen of andere uitdagingen die de ontwikkeling van de jongere beïnvloeden.
              </p>
            </div>
          </ScrollSection>
        </div>
      </section>

      <section className="bg-cream-50 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <ScrollSection delay={0.1}>
              <div className="relative h-64 md:h-96 rounded-lg overflow-hidden shadow-lg order-2 md:order-1">
                <AnimatedImage
                  src="/images/family-1.webp"
                  alt="Begeleider luistert naar gezin tijdens gesprek"
                  fill
                  className="object-cover"
                />
              </div>
            </ScrollSection>
            <ScrollSection delay={0.2}>
              <div className="order-1 md:order-2">
                <h2 className="text-2xl md:text-3xl font-semibold text-sage-800 mb-6">
                  Onze kernwaarden
                </h2>
                <div className="space-y-4 mb-8">
                  <div>
                    <h3 className="font-semibold text-warm-700 mb-2">Presentiebenadering</h3>
                    <p className="text-sage-700 text-sm leading-relaxed">
                      We zijn er waar de jongere en het gezin zijn. Door fysiek aanwezig te zijn in hun leefomgeving, bouwen we vertrouwen en kunnen we effectief ondersteunen.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-warm-700 mb-2">Cultuur-sensitief handelen</h3>
                    <p className="text-sage-700 text-sm leading-relaxed">
                      We respecteren en waarderen de culturele achtergrond van elke jongere en elk gezin, en passen onze begeleiding hierop aan.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-warm-700 mb-2">Oplossingsgericht begeleiden</h3>
                    <p className="text-sage-700 text-sm leading-relaxed">
                      We richten ons op de krachten en mogelijkheden van de jongere en het gezin, en werken samen aan praktische oplossingen.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-warm-700 mb-2">Samenwerking</h3>
                    <p className="text-sage-700 text-sm leading-relaxed">
                      We werken intensief samen met onderwijs, wijkteams, gemeenten en andere ketenpartners voor integrale ondersteuning.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <AnimatedButton href="/aanmelden" variant="primary">
                    Aanmelden
                  </AnimatedButton>
                  <AnimatedButton href="/contact" variant="secondary">
                    Contact opnemen
                  </AnimatedButton>
                </div>
              </div>
            </ScrollSection>
          </div>
        </div>
      </section>
    </main>
  );
}
