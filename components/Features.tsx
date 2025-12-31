import Image from 'next/image'

export default function Features() {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-20 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-epilogue font-bold text-[#404040] text-center mb-6">
          Simplifying your movement
        </h2>
        <p className="text-lg text-[#404040] text-center font-sora max-w-5xl mx-auto mb-16">
        Our EV charging solutions are engineered to eliminate common network issues. No more downtime from weak signals or cloud failures. Built-in intelligence keeps stations running when others fail.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Residential Card */}
          <div className="bg-[#F8F8F8] rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition">
            <div className="relative w-full h-64 mb-6 rounded-lg overflow-hidden">
              <Image
                src="/images/residential.jpg"
                alt="Residential EV Charging"
                fill
                className="object-cover"
              />
            </div>
            <h3 className="text-base font-bold text-[#FC7F39] uppercase tracking-[0.26em] mb-3 text-center">Residential</h3>
            <p className="text-[#484848] text-[18px] leading-relaxed text-center">
              Our EV charging solutions are engineered to eliminate common network issues. No more downtime from weak signals or cloud failures. Built-in intelligence keeps stations running when others fail.
            </p>
          </div>

          {/* Commercial Card */}
          <div className="bg-[#F8F8F8] rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition">
            <div className="relative w-full h-64 mb-6 rounded-lg overflow-hidden">
              <Image
                src="/images/commercial.jpg"
                alt="Commercial EV Charging"
                fill
                className="object-cover"
              />
            </div>
            <h3 className="text-base font-bold text-[#FC7F39] uppercase tracking-[0.26em] mb-3 text-center">Commercial</h3>
            <p className="text-[#484848] text-[18px] leading-relaxed text-center">
            Commercial destinations benefit from EV charging that attracts high-value customers, increases dwell time, and future-proofs assets with scalable, revenue-generating infrastructure.</p>
          </div>

          {/* Public & Mixed Use Card */}
          <div className="bg-[#F8F8F8] rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition">
            <div className="relative w-full h-64 mb-6 rounded-lg overflow-hidden">
              <Image
                src="/images/public.jpg"
                alt="Public EV Charging"
                fill
                className="object-cover"
              />
            </div>
            <h3 className="text-base font-bold text-[#FC7F39] uppercase tracking-[0.26em] mb-3 text-center">Public & Mixed Use</h3>
            <p className="text-[#484848] text-[18px] leading-relaxed text-center">
            Public and mixed-use spaces are strengthened by accessible EV charging that serves diverse users, supports urban mobility, and enables cleaner transportation at scale.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

