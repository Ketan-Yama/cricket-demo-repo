'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-primary">
              🏏 Elite Cricket Academy
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-primary transition">Home</Link>
            <Link href="/about" className="text-gray-700 hover:text-primary transition">About</Link>
            <Link href="/programs" className="text-gray-700 hover:text-primary transition">Programs</Link>
            <Link href="/nutrition" className="text-gray-700 hover:text-primary transition">Nutrition</Link>
            <Link href="/contact" className="bg-secondary text-white px-6 py-2 rounded-lg hover:bg-red-700 transition">
              Enroll Now
            </Link>
          </div>

          <button 
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4">
            <Link href="/" className="block py-2 text-gray-700 hover:text-primary">Home</Link>
            <Link href="/about" className="block py-2 text-gray-700 hover:text-primary">About</Link>
            <Link href="/programs" className="block py-2 text-gray-700 hover:text-primary">Programs</Link>
            <Link href="/nutrition" className="block py-2 text-gray-700 hover:text-primary">Nutrition</Link>
            <Link href="/contact" className="block py-2 text-secondary font-semibold">Enroll Now</Link>
          </div>
        )}
      </nav>
    </header>
  );
}
