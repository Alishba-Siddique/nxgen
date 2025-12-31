'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  const toggleMenu = (): void => {
    setIsMenuOpen(!isMenuOpen);
  };

  const router = useRouter();

  return (
    <nav className="relative z-20 px-4 md:px-12 lg:px-20 py-6 md:py-8 flex items-center justify-center">
      <div className="w-full max-w-7xl mx-auto relative">
        <div className="relative backdrop-blur-sm bg-gradient-to-r from-blue-200/20 via-blue-300/25 to-purple-300/20 rounded-full border border-white/30 shadow-xl px-4 md:px-8 py-3 md:py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <a
              href="/home"
              className="text-white text-xl md:text-2xl lg:text-3xl font-bold font-montserrat"
            >
              NXGEN
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8 text-[16px]">
            <a
              href="/home"
              className="text-[#1C1818] font-medium hover:text-[#1C1818]/50 transition"
            >
              Home
            </a>
            <a
              href="/about"
              className="text-[#1C1818] font-medium hover:text-[#1C1818]/50 transition"
            >
              About Us
            </a>
            <a
              href="/privacy"
              className="text-[#1C1818] font-medium hover:text-[#1C1818]/50 transition"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              className="text-[#1C1818] font-medium hover:text-[#1C1818]/50 transition"
            >
              Terms of Use
            </a>
            <a
              href="/support"
              className="text-[#1C1818] font-medium hover:text-[#1C1818]/50 transition"
            >
              Support
            </a>
          </div>

          {/* Desktop Connect Button */}
          <button
            className="hidden lg:block bg-[#193050] hover:bg-[#193050]/80 text-white px-4 md:px-6 py-2 md:py-2.5 rounded-full text-[16px] font-medium transition shadow-md"
            onClick={() => router.push('/connect')}
          >
            Connect
          </button>

          {/* Mobile Hamburger Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden text-[#1C1818] p-2 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu - Overlay */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 mt-2 backdrop-blur-xl bg-gradient-to-r from-blue-200/20 via-blue-300/25 to-purple-300/20 rounded-2xl border border-white/30 shadow-xl p-6 z-50">
            <div className="flex flex-col gap-4 text-[16px]">
              <a
                href="/home"
                onClick={() => setIsMenuOpen(false)}
                className="text-[#1C1818]  font-medium hover:text-[#1C1818]/50 transition py-2"
              >
                Home
              </a>
              <a
                href="/about"
                onClick={() => setIsMenuOpen(false)}
                className="text-[#1C1818]  font-medium hover:text-[#1C1818]/50 transition py-2"
              >
                About Us
              </a>
              <a
                href="/privacy"
                onClick={() => setIsMenuOpen(false)}
                className="text-[#1C1818]  font-medium hover:text-[#1C1818]/50 transition py-2"
              >
                Privacy Policy
              </a>
              <a
                href="/terms"
                onClick={() => setIsMenuOpen(false)}
                className="text-[#1C1818]  font-medium hover:text-[#1C1818]/50 transition py-2"
              >
                Terms of Use
              </a>
              <a
                href="/support"
                onClick={() => setIsMenuOpen(false)}
                className="text-[#1C1818]  font-medium hover:text-[#1C1818]/50 transition py-2"
              >
                Support
              </a>
              <button
                className="bg-[#193050] hover:bg-[#193050]/80 text-white px-6 py-3 rounded-full text-[16px] font-medium transition shadow-md mt-2"
                onClick={() => router.push('/connect')}
              >
                Connect
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
