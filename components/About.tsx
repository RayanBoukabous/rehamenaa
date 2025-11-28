'use client'

import { useEffect, useRef, useState } from 'react'
import { Building2, Target, Award } from 'lucide-react'

export default function About() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  const features = [
    {
      icon: Building2,
      title: 'Vision Forte',
      description:
        "L'union de la construction autour d'une vision forte : construire intelligemment, durablement et efficacement.",
    },
    {
      icon: Target,
      title: 'Projets Sur Mesure',
      description:
        'REHAMENA conçoit des projets sur mesure, avec précision, rigueur et fierté, refusant les solutions standardisées.',
    },
    {
      icon: Award,
      title: 'Qualité au Cœur',
      description:
        "L'entreprise place la qualité au cœur de son engagement, fondée sur des valeurs solides et un savoir-faire maîtrisé.",
    },
  ]

  return (
    <section
      id="apropos"
      ref={sectionRef}
      className="py-24 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Qui Sommes-Nous
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-dark to-accent-purple mx-auto mb-8" />
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            REHAMENA est l'union de la construction autour d'une vision forte :
            construire intelligemment, durablement et efficacement.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className={`bg-gradient-to-br from-primary-dark via-primary-dark to-primary-light text-white rounded-lg p-8 border border-primary-light/20 hover:border-primary-light/40 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 hover:scale-110">
                  <Icon size={32} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-white/80 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

