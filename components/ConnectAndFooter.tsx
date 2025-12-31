'use client';
import React, { useState } from 'react'

export default function ConnectAndFooter() {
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
    <>
      {/* Connect Section */}
      <section className="relative bg-white pt-12 md:pt-20 pb-0 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 items-end">
            
            {/* Image Section - Will extend into footer */}
            <div className="relative flex justify-center  self-end order-1 md:order-1 z-10">
              <div className="relative w-full max-w-[240px] sm:max-w-[280px] md:max-w-[320px] lg:max-w-[400px]" 
                   style={{ aspectRatio: '566/696' }}>
                <img
                  src="/images/connect.png"
                  alt="Let's Connect"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Content Section */}
            <div className="pb-8 md:pb-16 order-2 md:order-2">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4 md:mb-6">
                Let's Connect
              </h2>
              <p className="text-base md:text-lg text-gray-600 mb-6 md:mb-8 leading-relaxed">
              Ready to power up your EV experience or partner with us? We'd love to hear from you. Reach out to learn how NXGEN can bring reliable charging to your community, business, or organization. Contact us to discuss partnerships, investment opportunities, or general inquiries – together, let's drive the future of electric mobility.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                <button className="bg-[#4444DC] hover:bg-indigo-700 text-white px-6 md:px-10 py-2  rounded-full font-medium text-sm md:text-base transition flex items-center justify-center gap-1">
                  BOOK A CALL
                  <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <mask id="mask0_4284_1096" style={{ maskType: 'alpha' }}
                     maskUnits="userSpaceOnUse" x="-1" y="0" width="35" height="34">
                  <rect x="16.9706" width="24" height="24" transform="rotate(45 16.9706 0)" fill="#D9D9D9"/>
                  </mask>
                  <g mask="url(#mask0_4284_1096)">
                  <path d="M8.76812 17.2536L8.76812 15.2737H22.3446L16.2635 9.19261L17.6777 7.7784L26.163 16.2637L17.6777 24.749L16.2635 23.3347L22.3446 17.2536L8.76812 17.2536Z" fill="white"/>
                  </g>
                  </svg>
                </button>
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 md:px-10 py-2  rounded-full font-medium text-sm md:text-base transition flex items-center justify-center gap-1">
                  VIEW CASE STUDIES
                  <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <mask id="mask0_4284_1096" style={{ maskType: 'alpha' }}
                   maskUnits="userSpaceOnUse" x="-1" y="0" width="35" height="34">
                  <rect x="16.9706" width="24" height="24" transform="rotate(45 16.9706 0)" fill="#D9D9D9"/>
                  </mask>
                  <g mask="url(#mask0_4284_1096)">
                  <path d="M8.76812 17.2536L8.76812 15.2737H22.3446L16.2635 9.19261L17.6777 7.7784L26.163 16.2637L17.6777 24.749L16.2635 23.3347L22.3446 17.2536L8.76812 17.2536Z" fill="white"/>
                  </g>
                  </svg>
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer Section */}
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
                    <a href="/home" className="text-white/90 hover:text-white transition text-xs md:text-sm tracking-wider uppercase font-medium">
                      HOME
                    </a>
                  </li>
                  <li>
                    <a href="/about" className="text-white/90 hover:text-white transition text-xs md:text-sm tracking-wider uppercase font-medium">
                      ABOUT US
                    </a>
                  </li>
                  <li>
                    <a href="/privacy" className="text-white/90 hover:text-white transition text-xs md:text-sm tracking-wider uppercase font-medium">
                      PRIVACY POLICY
                    </a>
                  </li>
                  <li>
                    <a href="/terms" className="text-white/90 hover:text-white transition text-xs md:text-sm tracking-wider uppercase font-medium">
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
                    <a href="#home" className="text-white/90 hover:text-white transition text-xs tracking-wider uppercase font-medium">
                      HOME
                    </a>
                  </li>
                  <li>
                    <a href="/about" className="text-white/90 hover:text-white transition text-xs tracking-wider uppercase font-medium">
                      ABOUT US
                    </a>
                  </li>
                  <li>
                    <a href="/privacy" className="text-white/90 hover:text-white transition text-xs tracking-wider uppercase font-medium">
                      PRIVACY POLICY
                    </a>
                  </li>
                  <li>
                    <a href="/terms" className="text-white/90 hover:text-white transition text-xs tracking-wider uppercase font-medium">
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
              <h3 className="font-semibold mb-3 md:mb-4 text-base md:text-lg">Newsletter Signup</h3>
              <p className="text-white/90 text-xs md:text-sm mb-6 md:mb-7 leading-relaxed">
                Get the latest news about the company and its updateddelivered straight to your inbox. Stay ahead, stay secure, and stay informed.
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
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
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
    </>
  )
}

