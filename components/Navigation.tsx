'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: '/', label: 'Home' },
    { href: '/aanbod', label: 'Aanbod' },
    { href: '/werkwijze', label: 'Werkwijze' },
    { href: '/voor-wie', label: 'Voor wie' },
    { href: '/aanmelden', label: 'Aanmelden' },
    { href: '/contact', label: 'Contact' },
    { href: '/over-timcare', label: 'Over TimCare' },
  ];

  return (
    <nav className="bg-cream-50 shadow-sm border-b border-warm-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          <Link 
            href="/" 
            className="flex items-center transition-transform duration-300 hover:scale-105 hover:drop-shadow-md"
          >
            <Image
              src="/logo.png"
              alt="TimCare logo"
              width={200}
              height={70}
              className="h-10 w-auto max-h-10 md:w-[200px] md:h-auto md:max-h-[70px] object-contain"
              priority
            />
          </Link>
          
          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md text-sage-700 hover:text-warm-600 hover:bg-warm-50"
            aria-label="Toggle menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          {/* Desktop menu */}
          <div className="hidden md:flex md:space-x-6">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sage-700 hover:text-warm-600 px-3 py-2 text-sm font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-2">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sage-700 hover:text-warm-600 hover:bg-warm-50 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

