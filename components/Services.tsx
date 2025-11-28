'use client'

import { useEffect, useRef, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { services } from '@/lib/servicesData'

export default function Services() {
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


  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-24 bg-gradient-to-b from-gray-50 to-white"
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
            Nos Services
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-dark to-accent-purple mx-auto mb-8" />
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Des solutions complètes pour tous vos projets de réaménagement
          </p>
        </div>

        <div className="mt-12 relative px-12 lg:px-16">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              640: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            navigation={true}
            pagination={{ clickable: true }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            className="services-swiper"
          >
            {services.map((service, index) => {
              return (
                <SwiperSlide key={index} style={{ height: 'auto', display: 'flex' }}>
                  <Link
                    href={`/services/${service.slug}`}
                    className={`bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 flex flex-col w-full cursor-pointer ${
                      isVisible
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-10'
                    }`}
                    style={{ transitionDelay: `${index * 100}ms`, height: '100%' }}
                  >
                    {/* Image */}
                    <div className="relative h-64 w-full overflow-hidden bg-gray-50 flex-shrink-0">
                      <img
                        src={service.images[0]}
                        alt={service.title}
                        className="w-full h-full object-cover object-center"
                        loading="lazy"
                      />
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3 flex-shrink-0">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 mb-3 leading-relaxed flex-grow">
                        {service.description}
                      </p>
                      {service.details && (
                        <div className="space-y-2 text-sm text-gray-500 mb-4 flex-shrink-0">
                          {service.details.interior && (
                            <p>
                              <span className="font-semibold">Intérieurs:</span>{' '}
                              {service.details.interior}
                            </p>
                          )}
                          {service.details.exterior && (
                            <p>
                              <span className="font-semibold">Extérieur:</span>{' '}
                              {service.details.exterior}
                            </p>
                          )}
                          {service.details.aspect && (
                            <p>{service.details.aspect}</p>
                          )}
                          {service.details.application && (
                            <p>{service.details.application}</p>
                          )}
                        </div>
                      )}
                      <div className="mt-auto flex-shrink-0">
                        <div className="group inline-flex items-center justify-center space-x-2 px-6 py-3 bg-primary-dark text-white font-semibold rounded-lg hover:bg-primary-light hover:shadow-lg transition-all duration-300 w-full">
                          <span>Voir les détails</span>
                          <ArrowRight
                            size={18}
                            className="group-hover:translate-x-1 transition-transform"
                          />
                        </div>
                      </div>
                    </div>
                  </Link>
                </SwiperSlide>
              )
            })}
          </Swiper>
        </div>
      </div>

      <style jsx global>{`
        .services-swiper .swiper-wrapper {
          align-items: stretch;
        }
        .services-swiper .swiper-slide {
          height: auto;
          display: flex;
        }
        .services-swiper .swiper-button-next,
        .services-swiper .swiper-button-prev {
          color: #1e3a5f;
          background: white;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          z-index: 20;
          top: 50%;
          transform: translateY(-50%);
        }
        .services-swiper .swiper-button-next {
          right: -60px;
        }
        .services-swiper .swiper-button-prev {
          left: -60px;
        }
        .services-swiper .swiper-button-next:after,
        .services-swiper .swiper-button-prev:after {
          font-size: 20px;
        }
        .services-swiper .swiper-pagination {
          position: relative;
          margin-top: 30px;
          z-index: 10;
        }
        .services-swiper .swiper-pagination-bullet {
          background: #1e3a5f;
        }
        .services-swiper .swiper-pagination-bullet-active {
          background: #8b5cf6;
        }
        @media (max-width: 1024px) {
          .services-swiper .swiper-button-next {
            right: -50px;
          }
          .services-swiper .swiper-button-prev {
            left: -50px;
          }
        }
        @media (max-width: 768px) {
          .services-swiper .swiper-button-next {
            right: -40px;
          }
          .services-swiper .swiper-button-prev {
            left: -40px;
          }
        }
      `}</style>
    </section>
  )
}

