'use client';

import AnimatedImage from '@/components/AnimatedImage';
import AnimatedButton from '@/components/AnimatedButton';
import ScrollSection from '@/components/ScrollSection';

export default function Aanmelden() {
  return (
    <main className="min-h-screen py-8 md:py-12 bg-cream-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollSection>
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-semibold text-sage-800 mb-4">
              Aanmelden
            </h1>
            <p className="text-lg text-sage-700 leading-relaxed">
              U kunt op verschillende manieren contact met ons opnemen voor een aanmelding. Wij nemen de tijd om uw hulpvraag goed te begrijpen en samen te kijken of onze ambulante begeleiding passend is voor uw situatie.
            </p>
          </div>
        </ScrollSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <ScrollSection delay={0.1}>
            <div className="relative h-64 md:h-96 rounded-lg overflow-hidden shadow-lg">
              <AnimatedImage
                src="/images/support-1.webp"
                alt="Begeleider en jongere praten samen tijdens kennismaking"
                fill
                className="object-cover"
              />
            </div>
          </ScrollSection>
          <div className="bg-white p-6 md:p-8 rounded-lg shadow-sm border border-warm-100">
            <div className="space-y-8">
              <section>
                <h2 className="text-xl font-semibold text-warm-700 mb-3">
                  Telefonisch contact
                </h2>
                <p className="text-sage-700 mb-3 leading-relaxed">
                  U kunt telefonisch contact met ons opnemen voor het maken van een afspraak of het stellen van vragen. Wij zijn bereikbaar op werkdagen tussen 9:00 en 17:00 uur.
                </p>
                <a
                  href="tel:0624456273"
                  className="text-warm-600 hover:text-warm-700 font-medium text-lg"
                >
                  06-24456273
                </a>
                <p className="text-sage-600 text-sm mt-2">
                  Maandag tot vrijdag, 9:00 - 17:00
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-warm-700 mb-3">
                  Per e-mail
                </h2>
                <p className="text-sage-700 mb-3 leading-relaxed">
                  U kunt een e-mail sturen met uw hulpvraag en contactgegevens. Wij reageren binnen twee werkdagen op uw bericht.
                </p>
                <a
                  href="mailto:info@timcare.nl"
                  className="text-warm-600 hover:text-warm-700 font-medium"
                >
                  info@timcare.nl
                </a>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-warm-700 mb-3">
                  Via contactformulier
                </h2>
                <p className="text-sage-700 mb-4 leading-relaxed">
                  Vul het contactformulier in op de contactpagina. Wij nemen binnen twee werkdagen contact met u op voor het maken van een afspraak.
                </p>
                <AnimatedButton href="/contact" variant="primary">
                  Naar contactformulier
                </AnimatedButton>
              </section>
            </div>
          </div>
        </div>

        <ScrollSection delay={0.2}>
          <div className="bg-white p-6 md:p-8 rounded-lg shadow-sm border border-warm-100">
            <h2 className="text-2xl font-semibold text-warm-700 mb-6">
              Het aanmeldproces
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-warm-700 mb-2">
                  Stap 1: Eerste contact
                </h3>
                <p className="text-sage-700 leading-relaxed">
                  Na uw eerste contact nemen wij binnen twee werkdagen contact met u op. We bespreken kort uw hulpvraag en kijken samen of onze ambulante begeleiding passend is voor uw situatie. We beantwoorden uw vragen en geven informatie over onze werkwijze.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-warm-700 mb-2">
                  Stap 2: Intakegesprek
                </h3>
                <p className="text-sage-700 leading-relaxed">
                  Als we samen tot de conclusie komen dat onze begeleiding passend is, plannen we een intakegesprek. Dit gesprek vindt plaats op een locatie die voor u prettig is: thuis, op school of op ons kantoor. Tijdens het intakegesprek maken we uitgebreid kennis met elkaar en bespreken we de hulpvraag, de achtergrond van de situatie en de verwachtingen.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-warm-700 mb-2">
                  Stap 3: Plan van aanpak
                </h3>
                <p className="text-sage-700 leading-relaxed">
                  Na het intakegesprek stellen we samen met u een plan van aanpak op. Dit plan bevat concrete doelen, de werkwijze en de frequentie van de begeleiding. We bespreken het plan met u en stellen het bij waar nodig, zodat het aansluit bij uw situatie en behoeften.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-warm-700 mb-2">
                  Stap 4: Start begeleiding
                </h3>
                <p className="text-sage-700 leading-relaxed">
                  Wanneer het plan van aanpak is vastgesteld, starten we met de begeleiding. We werken op school, thuis of in de wijk, afhankelijk van wat er nodig is. We zorgen voor goede afstemming met alle betrokken partijen en houden u op de hoogte van de voortgang.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-warm-700 mb-2">
                  Stap 5: Evaluatie en bijstelling
                </h3>
                <p className="text-sage-700 leading-relaxed">
                  Regelmatig evalueren we samen met u de voortgang en de effectiviteit van de begeleiding. We bespreken wat er goed gaat, wat er nog aandacht nodig heeft en of de doelen nog steeds passend zijn. Op basis van de evaluatie stellen we het plan van aanpak bij waar nodig.
                </p>
              </div>
            </div>
          </div>
        </ScrollSection>
      </div>
    </main>
  );
}
