'use client'

import Image from 'next/image'
import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'

export default function Portfolio() {
  const [currentSlide, setCurrentSlide] = useState<number>(0)
  const totalSlides = 5
  const router = useRouter()
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  // Infinite loop auto-play
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides)
    }, 3000) // Change slide every 3 seconds

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [totalSlides])

  const handleSlideClick = (): void => {
    router.push('/home')
  }

  return (
    <section className="py-20 px-6 md:px-12 lg:px-20 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 text-center mb-12">
          Our Portfolio of Projects
        </h2>

        <div className="relative w-full max-w-5xl mx-auto">
          {/* Slider Container */}
          <div className="relative w-full h-96 md:h-[500px] rounded-lg overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out h-full"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {Array.from({ length: totalSlides }).map((_, index) => (
                <div
                  key={index}
                  className="relative min-w-full h-full flex-shrink-0 cursor-pointer"
                  onClick={handleSlideClick}
                >
                  <Image
                    src="/images/portfolio.jpg"
                    alt={`NXGEN Project Portfolio - Slide ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Carousel Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? 'bg-purple-600 w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

