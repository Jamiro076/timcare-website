'use client';

import { motion } from 'framer-motion';
import AnimatedImage from '@/components/AnimatedImage';
import ScrollSection from '@/components/ScrollSection';

export default function Contact() {
  return (
    <main className="min-h-screen py-8 md:py-12 bg-cream-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollSection>
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-semibold text-sage-800 mb-4">
              Contact
            </h1>
            <p className="text-lg text-sage-700">
              Neem contact met ons op voor vragen over onze ambulante begeleiding of voor het maken van een afspraak voor een intakegesprek.
            </p>
          </div>
        </ScrollSection>

        <ScrollSection delay={0.1}>
          <div className="mb-8 relative h-48 md:h-64 rounded-lg overflow-hidden shadow-lg">
            <AnimatedImage
              src="/images/support-2.webp"
              alt="Begeleider is bereikbaar voor contact en gesprek"
              fill
              className="object-cover"
            />
          </div>
        </ScrollSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-8">
          <ScrollSection delay={0.2}>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-warm-100">
              <h2 className="text-xl font-semibold text-warm-700 mb-4">
                Contactgegevens
              </h2>
              <div className="space-y-4 text-sage-700">
                <div>
                  <p className="font-medium mb-1 text-sage-800">Organisatie</p>
                  <p>TimCare</p>
                </div>
                <div>
                  <p className="font-medium mb-1 text-sage-800">Contactpersoon</p>
                  <p>Tim van Dijk</p>
                </div>
                <div>
                  <p className="font-medium mb-1 text-sage-800">Telefoon</p>
                  <a
                    href="tel:0624456273"
                    className="text-warm-600 hover:text-warm-700 font-medium"
                  >
                    06-24456273
                  </a>
                </div>
                <div>
                  <p className="font-medium mb-1 text-sage-800">E-mail</p>
                  <a
                    href="mailto:info@timcare.nl"
                    className="text-warm-600 hover:text-warm-700 font-medium"
                  >
                    info@timcare.nl
                  </a>
                </div>
                <div>
                  <p className="font-medium mb-1 text-sage-800">KVK-nummer</p>
                  <p>90986865</p>
                </div>
                <div>
                  <p className="font-medium mb-1 text-sage-800">Bereikbaar</p>
                  <p className="text-sm">Maandag tot vrijdag, 9:00 - 17:00</p>
                  <p className="text-sm text-sage-600">Buiten kantoortijd voor spoed</p>
                </div>
              </div>
            </div>
          </ScrollSection>

          <ScrollSection delay={0.3}>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-warm-100">
              <h2 className="text-xl font-semibold text-warm-700 mb-4">
                Bezoekadres
              </h2>
              <div className="space-y-2 text-sage-700">
                <p className="font-medium text-sage-800">TimCare</p>
                <p>Chromietdijk 99</p>
                <p>4706 BJ Roosendaal</p>
              </div>
            </div>
          </ScrollSection>
        </div>

        <ScrollSection delay={0.4}>
          <div className="bg-white p-6 md:p-8 rounded-lg shadow-sm border border-warm-100">
            <h2 className="text-2xl font-semibold text-warm-700 mb-6">
              Stuur een bericht
            </h2>
            <p className="text-sage-700 mb-6 leading-relaxed">
              Heeft u vragen over onze ambulante begeleiding of wilt u een intakegesprek inplannen? Vul onderstaand contactformulier in en wij nemen zo spoedig mogelijk contact met u op.
            </p>
            <form className="space-y-6">
              <div>
                <label
                  htmlFor="naam"
                  className="block text-sm font-medium text-sage-800 mb-2"
                >
                  Naam
                </label>
                <input
                  type="text"
                  id="naam"
                  name="naam"
                  className="w-full px-4 py-3 border border-sage-300 rounded-lg focus:ring-2 focus:ring-warm-500 focus:border-warm-500 bg-cream-50"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-sage-800 mb-2"
                >
                  E-mailadres
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-4 py-3 border border-sage-300 rounded-lg focus:ring-2 focus:ring-warm-500 focus:border-warm-500 bg-cream-50"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="telefoon"
                  className="block text-sm font-medium text-sage-800 mb-2"
                >
                  Telefoonnummer (optioneel)
                </label>
                <input
                  type="tel"
                  id="telefoon"
                  name="telefoon"
                  className="w-full px-4 py-3 border border-sage-300 rounded-lg focus:ring-2 focus:ring-warm-500 focus:border-warm-500 bg-cream-50"
                />
              </div>

              <div>
                <label
                  htmlFor="bericht"
                  className="block text-sm font-medium text-sage-800 mb-2"
                >
                  Uw bericht
                </label>
                <textarea
                  id="bericht"
                  name="bericht"
                  rows={5}
                  className="w-full px-4 py-3 border border-sage-300 rounded-lg focus:ring-2 focus:ring-warm-500 focus:border-warm-500 bg-cream-50"
                  placeholder="Beschrijf uw vraag of hulpvraag..."
                  required
                ></textarea>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="w-full sm:w-auto bg-warm-500 text-white px-8 py-3 rounded-lg font-medium hover:bg-warm-600 transition-colors shadow-sm"
              >
                Versturen
              </motion.button>
            </form>
          </div>
        </ScrollSection>
      </div>
    </main>
  );
}
