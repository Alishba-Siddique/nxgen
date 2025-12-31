'use client';
import React, { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterStatus('submitting');

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setNewsletterStatus('success');
        setEmail('');

        // Reset success message after 5 seconds
        setTimeout(() => setNewsletterStatus('idle'), 5000);
      } else {
        setNewsletterStatus('error');
      }
    } catch (error) {
      console.error('Newsletter subscription error:', error);
      setNewsletterStatus('error');
    }
  };

  return (
    <footer className="bg-[#4444DC] text-white py-12 md:py-16 lg:py-20 px-6 md:px-12 lg:px-20 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 lg:gap-24">
          {/* Left Side - Company Info & Navigation */}
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 md:mb-10 lg:mb-12 leading-none font-montserrat">
              <span className="text-white">NXGEN</span>
            </h2>

            {/* Desktop Layout */}
            <div className="hidden md:grid grid-cols-[auto_auto_auto] gap-12 lg:gap-16">
              {/* Navigation Links */}
              <ul className="flex flex-col gap-4">
                <li>
                  <a
                    href="/home"
                    className="text-white/90 hover:text-white transition text-xs md:text-sm tracking-wider uppercase font-medium"
                  >
                    HOME
                  </a>
                </li>
                <li>
                  <a
                    href="/about"
                    className="text-white/90 hover:text-white transition text-xs md:text-sm tracking-wider uppercase font-medium"
                  >
                    ABOUT US
                  </a>
                </li>
                <li>
                  <a
                    href="/privacy"
                    className="text-white/90 hover:text-white transition text-xs md:text-sm tracking-wider uppercase font-medium"
                  >
                    PRIVACY POLICY
                  </a>
                </li>
                <li>
                  <a
                    href="/terms"
                    className="text-white/90 hover:text-white transition text-xs md:text-sm tracking-wider uppercase font-medium"
                  >
                    TERMS & CONDITIONS
                  </a>
                </li>
              </ul>

              {/* Phone Number */}
              <div className="text-white/90 self-end">
                <p className="text-xs md:text-sm">+ 111 111 1111</p>
              </div>

              {/* Address */}
              <div className="text-white/90 self-end">
                <p className="text-xs md:text-sm">Address</p>
              </div>
            </div>

            {/* Mobile Layout */}
            <div className="md:hidden flex flex-col gap-8">
              <ul className="flex flex-col gap-3">
                <li>
                  <a
                    href="#home"
                    className="text-white/90 hover:text-white transition text-xs tracking-wider uppercase font-medium"
                  >
                    HOME
                  </a>
                </li>
                <li>
                  <a
                    href="/about"
                    className="text-white/90 hover:text-white transition text-xs tracking-wider uppercase font-medium"
                  >
                    ABOUT US
                  </a>
                </li>
                <li>
                  <a
                    href="/privacy"
                    className="text-white/90 hover:text-white transition text-xs tracking-wider uppercase font-medium"
                  >
                    PRIVACY POLICY
                  </a>
                </li>
                <li>
                  <a
                    href="/terms"
                    className="text-white/90 hover:text-white transition text-xs tracking-wider uppercase font-medium"
                  >
                    TERMS & CONDITIONS
                  </a>
                </li>
              </ul>

              <div className="flex flex-col md:flex-row gap-12">
                <div className="text-white/90">
                  <p className="text-xs">+ 111 111 1111</p>
                </div>
                <div className="text-white/90">
                  <p className="text-xs">Address</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Newsletter (Aligned with HOME) */}
          <div className="flex flex-col justify-start md:pt-[4.5rem] lg:pt-[5.5rem]">
            <h3 className="font-semibold mb-3 md:mb-4 text-base md:text-lg">
              Newsletter Signup
            </h3>
            <p className="text-white/90 text-xs md:text-sm mb-6 md:mb-7 leading-relaxed">
              Get the latest news about the company and its updateddelivered
              straight to your inbox. Stay ahead, stay secure, and stay
              informed.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                disabled={newsletterStatus === 'submitting'}
                className="w-full bg-transparent border-b-2 border-[#FC7F39]/80 text-white placeholder-white/70 focus:outline-none focus:border-[#FC7F39] pb-10 pt-1 text-xs pr-32 transition-colors disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={newsletterStatus === 'submitting'}
                className="absolute right-0 top-1/2 -translate-y-3/4 bg-white hover:bg-white/95 text-[#4444DC] px-5 md:px-6 py-4 rounded-md font-semibold transition flex items-center justify-center gap-2 text-xs whitespace-nowrap shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {newsletterStatus === 'submitting' ? 'Signing up...' : 'sign up'}
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </form>

            {/* Newsletter Status Messages */}
            {newsletterStatus === 'success' && (
              <div className="mt-4 p-3 bg-green-500/20 border border-green-400/50 rounded-lg">
                <p className="text-green-100 text-xs text-center">
                  Successfully subscribed! Check your email for confirmation.
                </p>
              </div>
            )}

            {newsletterStatus === 'error' && (
              <div className="mt-4 p-3 bg-red-500/20 border border-red-400/50 rounded-lg">
                <p className="text-red-100 text-xs text-center">
                  Something went wrong. Please try again.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
