import React from 'react'

export default function Product() {
  return (
    <section className="py-16 px-6 md:px-12 lg:px-20 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600">
      <div className="max-w-7xl mx-auto">
        {/* Charging Device Image */}
        <div className="flex justify-center mb-8">
          <div className="relative w-full max-w-md h-[400px] md:h-[500px]">
            <img
              src="/images/charging-device.png"
              alt="NXGEN EV Charging Device"
              className="w-full h-full object-contain drop-shadow-2xl"
            />
          </div>
        </div>

        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-3">
            The NXGEN Charging Network
          </h2>
          <p className="text-2xl md:text-3xl font-bold text-white mb-10">
            Fast, Reliable and Sustainable
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto text-white text-sm md:text-base mb-16">
            <p className="text-left">
              Our solutions are designed to make charging your EV as simple and reassuring as charging your phone. NXGEN's charging network combines cutting-edge hardware with intelligent software to deliver an unparalleled charging experience for drivers and site partners alike.
            </p>
            <p className="text-left">
              We fuse speed with simplicity, and sustainability with state-of-the-art tech. The result? An infrastructure platform that keeps electric vehicles moving and empowers more drivers to go electric. knowing NXGEN has them covered. We have active installations across the US.
            </p>
          </div>
        </div>

        {/* Feature Cards Grid - Top Row */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          {/* Blazing Speed */}
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <div className="flex justify-end mb-8">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" strokeWidth={1.5} />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6l4 2" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-orange-500 mb-3">Blazing Speed</h3>
            <p className="text-gray-600 text-sm leading-relaxed">NXGEN delivers ultra-fast DC charging with high-powered stations that dramatically reduce charging time, letting drivers top up in minutes while keeping pace with the future of mobility.</p>
          </div>

          {/* Unmatched Reliability */}
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <div className="flex justify-end mb-8">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-orange-500 mb-3">Unmatched Reliability</h3>
            <p className="text-gray-600 text-sm leading-relaxed">Engineered with redundancy, real-time monitoring, and predictive maintenance, our chargers achieve industry leading uptime so drivers can rely on consistent power every time.</p>
          </div>

          {/* Sustainable Energy */}
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <div className="flex justify-end mb-8">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-orange-500 mb-3">Sustainable Energy</h3>
            <p className="text-gray-600 text-sm leading-relaxed">By integrating renewable energy and smart-grid technology wherever possible, NXGEN reduces emissions, optimizes energy use, and supports the global transition to ecosystem.</p>
          </div>
        </div>

        {/* Feature Cards Grid - Bottom Row */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Smart Energy */}
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <div className="flex justify-end mb-8">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-orange-500 mb-3">Smart Energy</h3>
            <p className="text-gray-600 text-sm leading-relaxed">NXGEN's cloud-connected platform enables drivers to locate stations, monitor charging, and pay seamlessly while optimizing load balancing and energy performance in real time.</p>
          </div>

          {/* Universal & Accessible */}
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <div className="flex justify-end mb-8">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" strokeWidth={1.5} />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 12h20" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-orange-500 mb-3">Universal & Accessible</h3>
            <p className="text-gray-600 text-sm leading-relaxed">Supporting standard connectors and open payment systems, NXGEN stations serve all EVs and fleets in convenient locations with no memberships or brand restrictions required.</p>
          </div>

          {/* Let's Connect */}
          <div className="bg-indigo-700 rounded-3xl p-8 shadow-lg">
            <div className="flex justify-end mb-8">
              <svg className="w-12 h-12 text-white/90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-orange-400 mb-3">Let's Connect</h3>
            <p className="text-white text-lg font-semibold leading-relaxed">Begin your journey to seamless EV charging. contact us today to explore solutions for your needs.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

