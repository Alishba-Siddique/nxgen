import React from 'react';
import Image from 'next/image';
import Navigation from './Navigation';
import Footer from './Footer';

export default function About() {
  return (
    <>
      {/* Header with gradient background */}
      <header
        className="relative overflow-visible"
        style={{
          background: 'url(/images/bg-gradient.jpg) no-repeat center center',
          height: '140px',
        }}
      >
        <Navigation />
      </header>
      <section className="py-20 px-6 md:px-12 lg:px-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-[#404040] font-epilogue text-center mb-12">
            About us
          </h2>

          {/* First row: Text left (larger), Image right (smaller) */}
          <div className="grid md:grid-cols-5 gap-4 items-start mb-12 md:mb-16">
            <div className="md:col-span-3 text-[#484848]  text-sm md:text-[19px] leading-relaxed">
              <p>
                Born from a passion for innovation and sustainability, NXGEN was
                founded to meet the growing need for reliable, accessible
                electric vehicle charging infrastructure. As electric vehicles
                reshape transportation, NXGEN is building the next-generation
                network to power the EV revolution delivering fast, clean energy
                wherever people live, work, and travel. We saw that drivers
                needed better charging options, communities needed cleaner air,
                and our energy future needed bold action.
              </p>
            </div>
            <div className="md:col-span-2 relative w-full h-52 rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/images/story-1.jpg"
                alt="EV Charging Station"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Second row: Image left (smaller), Text right (larger) */}
          <div className="grid md:grid-cols-5 gap-4 items-start mb-12 md:mb-16">
            <div className="md:col-span-2 relative w-full h-52 rounded-lg overflow-hidden shadow-lg order-2 md:order-1">
              <Image
                src="/images/story-2.jpg"
                alt="EV Charging Infrastructure"
                fill
                className="object-cover"
              />
            </div>
            <div className="md:col-span-3 text-[#484848]  text-sm md:text-[19px] leading-relaxed order-1 md:order-2">
              <p>
                At NXGEN, our mission goes hand in hand with our values. We
                operate with integrity, putting transparency and performance
                first for our customers, partners, and investors. We believe in
                partnership working collaboratively with communities and
                organizations for long term success. We champion innovation,
                leveraging data and creativity to continuously improve our
                technology and services.
              </p>
            </div>
          </div>

          {/* Third row: Text left (larger), Image right (smaller) */}
          <div className="grid md:grid-cols-5 gap-4 items-start">
            <div className="md:col-span-3 text-[#484848] text-sm md:text-[19px] leading-relaxed">
              <p>
                We embrace diversity & inclusion, knowing that a diverse team
                and an open network drive the creativity and collaboration
                needed to build sustainable solutions. These core values guide
                every decision we make. We are building not just a network of
                chargers, but a culture of trust, forward-thinking, and
                inclusivity. Our commitment is to deliver an EV charging
                experience that reflects these values at every touchpoint.
              </p>
            </div>
            <div className="md:col-span-2 relative w-full h-52 rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/images/story-3.jpg"
                alt="EV Charging Technology"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
      <Image src="/images/portfolio.jpg" alt="Background" fill className="object-cover" />
      <Footer />
    </>
  );
}
