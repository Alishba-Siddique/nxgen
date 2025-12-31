import Image from 'next/image';

interface Testimonial {
  name: string;
  role: string;
  quote: string;
  image: string;
}

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      name: 'NINA WILLIS',
      role: 'Head Commercial Properties DX Group',
      quote:
        'NXGEN has completely changed how we think about EV charging—fast, reliable, and always available exactly when we need it.',
      image: '/images/testimonial-1.png',
    },
    {
      name: 'HARVEY DEWITT',
      role: 'City Council Member',
      quote:
        'From uptime to user experience, NXGEN sets a new benchmark for charging infrastructure that actually works in the real world.',
      image: '/images/testimonial-2.png',
    },
    {
      name: 'JUSTIN TAYLOT',
      role: 'Real Estate Developer',
      quote:
        'The combination of speed, smart technology, and seamless access makes NXGEN the most dependable charging partner we\'ve used.',
      image: '/images/testimonial-3.png',
    },
  ];

  return (
    <section className="py-20 px-6 md:px-12 lg:px-20 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 text-center mb-16">
          What our clients say
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="flex flex-col relative">
              {/* Card */}
              <div className="bg-gray-100 rounded-2xl px-8 pt-6 pb-20 shadow-sm relative">
                {/* Quote image positioned at top-left */}
                <div className="absolute -top-4 left-4 w-52 h-52 opacity-80 pointer-events-none">
                  <Image
                    src="/images/quote.png"
                    alt=""
                    fill
                    className="object-contain"
                  />
                </div>

                {/* Quote text */}
                <p className="text-gray-700 text-[18px] leading-relaxed pt-8">
                  {testimonial.quote}
                </p>
              </div>

              {/* Profile section - overlapping bottom of card */}
              <div className="flex items-center gap-4 px-8 -mt-10 relative z-10">
                {/* Profile image */}
                <div className="relative w-16 h-16 rounded-full bg-gray-200 flex-shrink-0 flex items-center justify-center overflow-hidden  shadow-md">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Name and role */}
              </div>
              <div className="flex flex-col font-bold font-sora text-black text-end -mt-20 mr-4 z-50">
                <h4 className="  tracking-wide text-[20px]">
                  {testimonial.name}
                </h4>
                <p className="text-[10px] leading-tight">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
