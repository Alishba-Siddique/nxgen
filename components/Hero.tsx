import Image from 'next/image'
import Navigation from './Navigation'

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Hero Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.jpg"
          alt="EV Charging Station"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-blue-600/70 to-purple-600/60"></div>
      </div>

      {/* Glassmorphism Navigation Bar */}
      <Navigation />

      {/* Hero Content */}
      <div className="relative z-0 px-6 md:px-12 lg:px-20 py-12 md:py-20 lg:py-32">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-epilogue lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-tight">
              Reliable EV Charging That You Can Trust
            </h1>
            <p className="text-lg font-bold font-sora md:text-xl text-white/90 mb-10 leading-relaxed">
            Industry-leading charging technology built for property owners, drivers, and smart infrastructure — no Wi-Fi, no interruptions, zero hassle.
            </p>
            
            {/* Call-to-Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-20">
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-semibold text-base transition shadow-lg flex items-center justify-center gap-4 group">
                BOOK A CONSULTATION
                <svg className=" group-hover:translate-x-1 transition-transform" width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                <mask id="mask0_4284_924" style={{"maskType":"alpha"}} maskUnits="userSpaceOnUse" x="-1" y="0" width="35" height="34">
                <rect x="16.9706" width="24" height="24" transform="rotate(45 16.9706 0)" fill="#D9D9D9"/>
                </mask>
                <g mask="url(#mask0_4284_924)">
                <path d="M8.76812 17.2534L8.76812 15.2735H22.3446L16.2635 9.19239L17.6777 7.77817L26.163 16.2635L17.6777 24.7487L16.2635 23.3345L22.3446 17.2534L8.76812 17.2534Z" fill="white"/>
                </g>
                </svg>
              </button>
              <button className="bg-white hover:bg-gray-50 text-gray-900 px-8 py-3 rounded-full font-semibold text-base transition shadow-lg flex items-center justify-center gap-4 group">
                VIEW CASE STUDIES
                <svg className=" group-hover:translate-x-1 transition-transform" width="18" height="17" viewBox="0 0 18 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M-0.000290101 9.47523L-0.000290354 7.49533H13.5762L7.49504 1.41421L8.90926 5.96046e-08L17.3945 8.48528L8.90926 16.9706L7.49504 15.5563L13.5762 9.47523L-0.000290101 9.47523Z" fill="black"/>
                </svg>

              </button>
            </div>
          </div>
        </div>

        {/* Client Logos */}
        <div className="relative z-20 mt-16 md:mt-24">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-full max-w-5xl">
                <Image
                  src="/images/logos-1.png"
                  alt="Client Logos"
                  width={1200}
                  height={200}
                  className="w-full h-auto opacity-90"
                />
              </div>
              <div className="w-full max-w-5xl">
                <Image
                  src="/images/logos-2.png"
                  alt="Client Logos"
                  width={1200}
                  height={200}
                  className="w-full h-auto opacity-90"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

