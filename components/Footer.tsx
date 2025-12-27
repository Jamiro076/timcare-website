import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-cream-50 border-t border-warm-100 py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-1">
            <Link 
              href="/" 
              className="inline-block transition-transform duration-300 hover:scale-105 hover:drop-shadow-md"
            >
              <Image
                src="/logo.png"
                alt="TimCare logo"
                width={140}
                height={50}
                className="h-10 w-auto md:h-auto md:w-[140px] object-contain"
              />
            </Link>
          </div>
          
          <div>
            <h3 className="font-semibold text-sage-800 mb-4">Navigatie</h3>
            <ul className="space-y-2 text-sm text-sage-700">
              <li>
                <Link href="/" className="hover:text-warm-600 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/aanbod" className="hover:text-warm-600 transition-colors">
                  Aanbod
                </Link>
              </li>
              <li>
                <Link href="/werkwijze" className="hover:text-warm-600 transition-colors">
                  Werkwijze
                </Link>
              </li>
              <li>
                <Link href="/voor-wie" className="hover:text-warm-600 transition-colors">
                  Voor wie
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sage-800 mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-sage-700">
              <li>
                <Link href="/aanmelden" className="hover:text-warm-600 transition-colors">
                  Aanmelden
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-warm-600 transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/over-timcare" className="hover:text-warm-600 transition-colors">
                  Over TimCare
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sage-800 mb-4">Contactgegevens</h3>
            <ul className="space-y-2 text-sm text-sage-700">
              <li>
                <p className="font-medium text-sage-800">TimCare</p>
              </li>
              <li>
                <p>Contactpersoon: Tim van Dijk</p>
              </li>
              <li>
                <a href="tel:0624456273" className="hover:text-warm-600 transition-colors">
                  06-24456273
                </a>
              </li>
              <li>
                <a href="mailto:info@timcare.nl" className="hover:text-warm-600 transition-colors">
                  info@timcare.nl
                </a>
              </li>
              <li>
                <p>KVK: 90986865</p>
              </li>
              <li>
                <p>Chromietdijk 99</p>
                <p>4706 BJ Roosendaal</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-warm-100 text-center text-sm text-sage-600">
          <p>&copy; {new Date().getFullYear()} TimCare. Alle rechten voorbehouden.</p>
        </div>
      </div>
    </footer>
  );
}

