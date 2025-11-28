import Image from 'next/image'

interface LogoProps {
  variant?: 'light' | 'dark'
  showText?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export default function Logo({ 
  variant = 'light', 
  showText = true,
  size = 'md' 
}: LogoProps = {}) {
  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-12 h-12 sm:w-14 sm:h-14',
    lg: 'w-24 h-24 sm:w-28 sm:h-28'
  }

  const textColor = variant === 'dark' ? 'text-white' : 'text-primary-dark'
  const taglineColor = variant === 'dark' ? 'text-gray-300' : 'text-gray-600'

  return (
    <a href="#accueil" className="flex items-center space-x-3 group">
      <div className={`relative ${sizeClasses[size]} flex-shrink-0`}>
        <Image
          src="/images/logo.png"
          alt="RéhAména Logo"
          fill
          className="object-contain transition-transform duration-300 group-hover:scale-105"
          priority
          sizes="(max-width: 640px) 64px, 80px"
        />
      </div>
      {showText && (
        <div className="flex flex-col hidden sm:flex">
          <span className={`text-lg font-bold ${textColor}`}>
            RéhAména
          </span>
          <span className={`text-[10px] ${taglineColor}`}>
            Building the future, Redefining the Past
          </span>
        </div>
      )}
    </a>
  )
}

