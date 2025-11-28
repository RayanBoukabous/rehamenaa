'use client'

import { useEffect, useState } from 'react'
import { ChevronDown, ArrowRight } from 'lucide-react'
import ImageCarousel from './ImageCarousel'

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Carousel */}
      <div className="absolute inset-0 z-0">
        <ImageCarousel />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary-dark/80 via-primary-dark/70 to-primary-dark/90 z-10" />

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div
          className={`transition-all duration-1000 ${
            isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
          }`}
        >
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 animate-slide-up">
            REHAMENA
          </h1>
          <p className="text-xl sm:text-2xl lg:text-3xl text-white/90 mb-4 font-light animate-slide-up delay-200">
            Construire intelligemment, durablement et efficacement
          </p>
          <p className="text-lg sm:text-xl text-white/80 max-w-3xl mx-auto mb-8 animate-slide-up delay-300">
            L'union de la construction autour d'une vision forte : des projets
            sur mesure avec précision, rigueur et fierté.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up delay-400">
            <a
              href="#services"
              className="group px-8 py-4 bg-white text-primary-dark font-semibold rounded-lg shadow-xl hover:bg-gray-100 transition-all duration-300 flex items-center space-x-2"
            >
              <span>Découvrir nos services</span>
              <ArrowRight
                size={20}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
            <a
              href="#contact"
              className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-primary-dark transition-all duration-300"
            >
              Nous contacter
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <ChevronDown size={32} className="text-white" />
      </div>
    </section>
  )
}

