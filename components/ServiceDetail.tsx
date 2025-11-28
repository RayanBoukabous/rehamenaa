'use client'

import { useState, useEffect, useCallback } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Thumbs, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/thumbs'
import Image from 'next/image'
import { 
  ArrowLeft, 
  Check,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import Link from 'next/link'
import { Service } from '@/lib/servicesData'

interface ServiceDetailProps {
  service: Service
}

export default function ServiceDetail({ service }: ServiceDetailProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null)

  const handleNext = useCallback(() => {
    setSelectedImageIndex((prev) => {
      if (prev === null) return null
      return (prev + 1) % service.images.length
    })
  }, [service.images.length])

  const handlePrevious = useCallback(() => {
    setSelectedImageIndex((prev) => {
      if (prev === null) return null
      return prev === 0 ? service.images.length - 1 : prev - 1
    })
  }, [service.images.length])

  // Navigation au clavier
  useEffect(() => {
    if (selectedImageIndex === null) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        handlePrevious()
      } else if (e.key === 'ArrowRight') {
        handleNext()
      } else if (e.key === 'Escape') {
        setSelectedImageIndex(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedImageIndex, handleNext, handlePrevious])

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Carousel */}
      <section className="relative h-[60vh] sm:h-[70vh] lg:h-[80vh] overflow-hidden">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={0}
          slidesPerView={1}
          navigation={true}
          pagination={{
            clickable: true,
            dynamicBullets: true,
          }}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          loop={true}
          className="h-full"
        >
          {service.images.map((image, index) => (
            <SwiperSlide key={index}>
              <div className="relative w-full h-full">
                <Image
                  src={image}
                  alt={`${service.title} - Image ${index + 1}`}
                  fill
                  className="object-cover"
                  priority={index === 0}
                  sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
                <div className="absolute bottom-0 left-0 right-0 z-10 p-8 sm:p-12">
                  <div className="container mx-auto">
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
                      {service.title}
                    </h1>
                    <p className="text-xl sm:text-2xl text-white/90 max-w-3xl">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Back Button */}
        <Link
          href="/#services"
          className="absolute top-24 left-4 sm:left-8 z-30 flex items-center space-x-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg hover:bg-white transition-colors shadow-lg"
        >
          <ArrowLeft size={20} className="text-primary-dark" />
          <span className="text-primary-dark font-medium">Retour</span>
        </Link>
      </section>

      {/* Content Section */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="prose prose-lg max-w-none">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                  À propos de ce service
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  {service.fullDescription || service.description}
                </p>

                {service.details && (
                  <div className="bg-gray-50 rounded-2xl p-8 mb-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6">
                      Détails du service
                    </h3>
                    <div className="space-y-4">
                      {service.details.interior && (
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">
                            Intérieurs:
                          </h4>
                          <p className="text-gray-600">{service.details.interior}</p>
                        </div>
                      )}
                      {service.details.exterior && (
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">
                            Extérieur:
                          </h4>
                          <p className="text-gray-600">{service.details.exterior}</p>
                        </div>
                      )}
                      {service.details.aspect && (
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">
                            Aspect:
                          </h4>
                          <p className="text-gray-600">{service.details.aspect}</p>
                        </div>
                      )}
                      {service.details.application && (
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">
                            Application:
                          </h4>
                          <p className="text-gray-600">
                            {service.details.application}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Image Gallery */}
                <div className="mt-12">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">
                    Galerie de réalisations
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {service.images.map((image, index) => (
                      <div
                        key={index}
                        onClick={() => setSelectedImageIndex(index)}
                        className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer"
                      >
                        <Image
                          src={image}
                          alt={`${service.title} - Réalisation ${index + 1}`}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-110"
                          sizes="(max-width: 640px) 50vw, 33vw"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Lightbox Modal */}
                {selectedImageIndex !== null && (
                  <div
                    className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
                    onClick={(e) => {
                      if (e.target === e.currentTarget) {
                        setSelectedImageIndex(null)
                      }
                    }}
                  >
                    {/* Close Button */}
                    <button
                      onClick={() => setSelectedImageIndex(null)}
                      className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10 bg-black/50 rounded-full p-2"
                      aria-label="Fermer"
                    >
                      <X size={32} />
                    </button>

                    {/* Previous Button */}
                    {service.images.length > 1 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          handlePrevious()
                        }}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-10 bg-black/50 rounded-full p-3"
                        aria-label="Image précédente"
                      >
                        <ChevronLeft size={32} />
                      </button>
                    )}

                    {/* Next Button */}
                    {service.images.length > 1 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          handleNext()
                        }}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-10 bg-black/50 rounded-full p-3"
                        aria-label="Image suivante"
                      >
                        <ChevronRight size={32} />
                      </button>
                    )}

                    {/* Image Counter */}
                    {service.images.length > 1 && (
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white bg-black/50 rounded-full px-4 py-2 z-10">
                        {selectedImageIndex + 1} / {service.images.length}
                      </div>
                    )}

                    {/* Image */}
                    <div className="relative max-w-7xl max-h-[90vh] w-full h-full">
                      <Image
                        src={service.images[selectedImageIndex]}
                        alt={`${service.title} - Image ${selectedImageIndex + 1}`}
                        fill
                        className="object-contain"
                        sizes="100vw"
                        priority
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                {/* Features */}
                {service.features && (
                  <div className="bg-gradient-to-br from-primary-dark to-primary-light rounded-2xl p-8 text-white mb-8">
                    <h3 className="text-2xl font-bold mb-6">Avantages</h3>
                    <ul className="space-y-4">
                      {service.features.map((feature, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <Check
                            size={20}
                            className="flex-shrink-0 mt-0.5 text-green-300"
                          />
                          <span className="text-white/90">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* CTA */}
                <div className="bg-white border-2 border-gray-200 rounded-2xl p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    Besoin d'un devis ?
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Contactez-nous pour discuter de votre projet et obtenir un
                    devis personnalisé.
                  </p>
                  <Link
                    href="/contact"
                    className="block w-full text-center px-6 py-3 bg-primary-dark text-white font-semibold rounded-lg hover:bg-primary-light hover:shadow-lg transition-all duration-300"
                  >
                    Demander un devis
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx global>{`
        .swiper-button-next,
        .swiper-button-prev {
          color: white;
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          width: 50px;
          height: 50px;
          border-radius: 50%;
          transition: all 0.3s;
        }
        .swiper-button-next:hover,
        .swiper-button-prev:hover {
          background: rgba(255, 255, 255, 0.3);
        }
        .swiper-button-next:after,
        .swiper-button-prev:after {
          font-size: 20px;
          font-weight: bold;
        }
        .swiper-pagination-bullet {
          background: rgba(255, 255, 255, 0.5);
          width: 12px;
          height: 12px;
        }
        .swiper-pagination-bullet-active {
          background: white;
          width: 32px;
          border-radius: 6px;
        }
      `}</style>
    </div>
  )
}

