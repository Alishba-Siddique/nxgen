'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import Navigation from './Navigation';
import Footer from './Footer';

const teamMembers = [
  {
    id: 1,
    name: 'Daniel Berg',
    role: 'Co-Founder',
    bio: 'Born from a passion for innovation and sustainability, NXGEN was founded to meet the growing need for reliable, accessible electric vehicle charging infrastructure. As electric vehicles reshape transportation, NXGEN is building the next-generation network to power the EV revolution.',
  },
  {
    id: 2,
    name: 'Daniel Berg',
    role: 'Co-Founder',
    bio: 'Born from a passion for innovation and sustainability, NXGEN was founded to meet the growing need for reliable, accessible electric vehicle charging infrastructure. As electric vehicles reshape transportation, NXGEN is building the next-generation network to power the EV revolution.',
  },
  {
    id: 3,
    name: 'Daniel Berg',
    role: 'Co-Founder',
    bio: 'Born from a passion for innovation and sustainability, NXGEN was founded to meet the growing need for reliable, accessible electric vehicle charging infrastructure. As electric vehicles reshape transportation, NXGEN is building the next-generation network to power the EV revolution.',
  },
  {
    id: 4,
    name: 'Daniel Berg',
    role: 'Co-Founder',
    bio: 'Born from a passion for innovation and sustainability, NXGEN was founded to meet the growing need for reliable, accessible electric vehicle charging infrastructure. As electric vehicles reshape transportation, NXGEN is building the next-generation network to power the EV revolution.',
  },
];

const testimonials = [
  {
    text: 'Our goal is to be a reliable and trustworthy supplier. Ensuring exceptional service has streamlined our operations in the past and will continue to do so in the future.',
    author: 'Alex Clements',
    company: 'Co-Founder',
  },
  {
    text: 'Our goal is to be a reliable and trustworthy supplier. Ensuring exceptional service',
    author: 'Alex Clements',
    company: 'Founder',
  },
  {
    text: 'Our operations in the past and will continue to do so in the future.',
    author: 'Alex Clements',
    company: 'CEO',
  },
  // Add more testimonials here for the slider
];

export default function About() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <header
        className="relative overflow-visible"
        style={{
          background: 'url(/images/bg-gradient.jpg) no-repeat center center',
          height: '140px',
        }}
      >
        <Navigation />
      </header>

      {/* About Us Section */}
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

      {/* Meet the Team Section */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-800 text-center mb-12">
          Meet the Team
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          {teamMembers.map((member, index) => (
            <div key={index} className="space-y-4 text-[#484848]">
              <img
                src="/images/team.jpg"
                alt={member.name}
                className="rounded-2xl w-full object-cover"
              />
              <h3 className="text-3xl font-bold">{member.name}</h3>
              <p className=" text-[22px]">{member.role}</p>
              <p className=" text-[18px] leading-[39px]">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonial Slider */}
      <section className="py-20 bg-white relative">
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 p-2 rounded-full bg-gray-100 text-gray-400 hover:bg-gray-200 transition-colors"
            aria-label="Previous testimonial"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <div className="space-y-6 px-12">
            <p className="text-2xl md:text-3xl font-bold text-gray-800 leading-tight">
              "{testimonials[currentSlide].text}"
            </p>
            <div className="flex flex-col items-center">
              <div className="text-blue-600 mb-2">
                <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
                  <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017V14H15.017C13.3601 14 12.017 12.6569 12.017 11V5H22.017V14C22.017 17.866 18.883 21 15.017 21H14.017ZM2.01697 21L2.01697 18C2.01697 16.8954 2.91241 16 4.01697 16H7.01697V14H3.01697C1.36012 14 0.0169678 12.6569 0.0169678 11V5H10.017V14C10.017 17.866 6.88301 21 3.01697 21H2.01697Z" />
                </svg>
              </div>
              <h4 className="font-bold text-gray-900">
                {testimonials[currentSlide].author}
              </h4>
              <p className="text-gray-500 text-sm">
                {testimonials[currentSlide].company}
              </p>
            </div>
          </div>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 p-2 rounded-full bg-gray-100 text-gray-400 hover:bg-gray-200 transition-colors"
            aria-label="Next testimonial"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </section>

      {/* Bottom Full Width Image */}
      <section className="w-full h-screen relative">
        <Image
          src="/images/nxgen-charger-full.jpg"
          alt="User with NXGEN Charger"
          fill
          className="object-cover"
        />
      </section>

      <Footer />
    </div>
  );
}
