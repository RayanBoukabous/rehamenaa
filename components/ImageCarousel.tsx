'use client'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/pagination'

export default function ImageCarousel() {
  // Remplacez ces images par vos propres images
  // Placez vos images dans /public/images/hero/
  // Format recommandé: JPG ou WebP, taille 1920x1080px minimum
  const images = [
    {
      url: '/images/hero/image1.jpg',
      alt: 'REHAMENA - Réalisation',
    },
    {
      url: '/images/hero/image2.jpg',
      alt: 'REHAMENA - Projet',
    },
    {
      url: '/images/hero/image3.jpg',
      alt: 'REHAMENA - Construction',
    },
    {
      url: '/images/hero/image4.jpg',
      alt: 'REHAMENA - Aménagement',
    },
    {
      url: '/images/hero/image5.jpg',
      alt: 'REHAMENA - Réalisation',
    },
    {
      url: '/images/hero/image6.jpg',
      alt: 'REHAMENA - Projet',
    },
    {
      url: '/images/hero/image7.jpg',
      alt: 'REHAMENA - Construction',
    },
  ]

  return (
    <Swiper
      modules={[Autoplay, EffectFade, Pagination]}
      effect="fade"
      autoplay={{
        delay: 5000,
        disableOnInteraction: false,
      }}
      pagination={{
        clickable: true,
        bulletClass: 'swiper-pagination-bullet !bg-white/50',
        bulletActiveClass: 'swiper-pagination-bullet-active !bg-white',
      }}
      loop={true}
      className="h-full w-full"
    >
      {images.map((image, index) => (
        <SwiperSlide key={index}>
          <div className="relative w-full h-screen">
            <img
              src={image.url}
              alt={image.alt}
              className="w-full h-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/40" />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  )
}

