import React from 'react';
import Image from 'next/image';

// Icon component that returns the appropriate SVG based on icon type
const FeatureIcon = ({ iconType }: { iconType: string }) => {
  const iconClass = 'w-12 h-12 text-gray-700';

  switch (iconType) {
    case 'bolt':
      return <Image src="/images/bolt.svg" alt="Bolt" width={65} height={65} />;
    case 'shield':
      return (
        <Image src="/images/shield.svg" alt="Bolt" width={65} height={65} />
      );
    case 'leaf':
      return <Image src="/images/leaf.svg" alt="Leaf" width={65} height={65} />;
    case 'smart':
      return (
        <Image src="/images/smart.svg" alt="Smart" width={65} height={65} />
      );
    case 'globe':
      return (
        <Image src="/images/globe.svg" alt="Globe" width={65} height={65} />
      );
    default:
      return null;
  }
};

// Phone icon for the CTA card
const PhoneIcon = () => {
  return (
    <svg
      className="w-12 h-12 text-white"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.965.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
      />
    </svg>
  );
};

export default function Product() {
  return (
    <section className="relative w-full">
      {/* 1. The Device Container (Positioned to pop out) */}
      <div className="relative z-20 flex justify-center px-6">
        <div className="relative w-full max-w-md aspect-[5/5] -mb-32 md:-mb-52 drop-shadow-[0_35px_35px_rgba(0,0,0,0.3)]">
          <Image
            src="/images/charging-device.png"
            alt="NXGEN EV Charging Device"
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>

      {/* 2. The Background Section (Triangular Gradient) */}
      <div
        className="relative pt-40 md:pt-56 pb-16 px-6 md:px-12 lg:px-20 overflow-hidden"
        style={{
          backgroundImage: 'url(/images/charging-bg.png)',
          backgroundSize: '100% 100%', // Stretch to fit the container precisely
          backgroundPosition: 'top center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="max-w-7xl mx-auto">
          {/* Title Section */}
          <div className="relative z-10 text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3">
              The NXGEN Charging Network
            </h2>
            <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-12">
              Fast, Reliable and Sustainable
            </p>

            <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto text-white text-base md:text-lg">
              <p className="text-left leading-relaxed opacity-90">
                Our solutions are designed to make charging your EV as simple
                and reassuring as charging your phone. NXGEN's charging network
                combines cutting-edge hardware with intelligent software to
                deliver an unparalleled charging experience for drivers and site
                partners alike.
              </p>
              <p className="text-left leading-relaxed opacity-90">
                We fuse speed with simplicity, and sustainability with
                state-of-the-art tech. The result? An infrastructure platform
                that keeps electric vehicles moving and empowers more drivers to
                go electric, knowing NXGEN has them covered. We have active
                installations across the US.
              </p>
            </div>
          </div>

          {/* Grid Layout - 3 Columns */}
          <div className="grid md:grid-cols-3 gap-6 relative z-10">
            {/* Feature Card Template */}
            {[
              {
                title: 'Blazing Speed',
                desc: 'NXGEN delivers ultra-fast DC charging with high-powered stations that dramatically reduce charging time, letting drivers top up in minutes while keeping pace with the future of mobility.',
                icon: 'bolt',
              },
              {
                title: 'Unmatched Reliability',
                desc: 'Engineered with redundancy, real-time monitoring, and predictive maintenance, our chargers achieve industry leading uptime so drivers can rely on consistent power every time.',
                icon: 'shield',
              },
              {
                title: 'Sustainable Energy',
                desc: 'By integrating renewable energy and smart-grid technology wherever possible, NXGEN reduces emissions, optimizes energy use, and supports the global transition to ecosystem.',
                icon: 'leaf',
              },
              {
                title: 'Smart Energy',
                desc: "NXGEN's cloud-connected platform enables drivers to locate stations, monitor charging, and pay seamlessly while optimizing load balancing and energy performance in real time.",
                icon: 'smart',
              },
              {
                title: 'Univeral & Acessible',
                desc: 'Supporting standard connectors and open payment systems, NXGEN stations serve all EVs and fleets in convenient locations with no memberships or brand restrictions required.',
                icon: 'globe',
              },
            ].map((card, idx) => (
              <div
                key={idx}
                className="bg-white rounded-[2rem] p-8 shadow-xl flex flex-col "
              >
                <div className="flex justify-end mb-4">
                  <FeatureIcon iconType={card.icon} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-3 text-[#FC7F39]">
                    {card.title}
                  </h3>
                  <p className="text-gray-600 text-base leading-[36px] ">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}

            {/* CTA Card (Purple) */}
            <div className="bg-gradient-to-br from-[#6366f1] to-[#4338ca] rounded-[2rem] p-8 shadow-xl text-white flex flex-col justify-between">
              <div className="flex justify-end mb-4">
                <Image
                  src="/images/phone.svg"
                  alt="Phone"
                  width={65}
                  height={65}
                />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-3 text-[#FC7F39]">
                  Let's Connect
                </h3>
                <p className="text-white/90 text-[32px] leading-tight font-bold">
                  Begin your journey to seamless EV charging, contact us today
                  to explore solutions for your needs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
