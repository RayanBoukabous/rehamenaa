'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Phone, Mail } from 'lucide-react'
import Logo from './Logo'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { label: 'Accueil', href: '/#accueil' },
    { label: 'À propos', href: '/#apropos' },
    { label: 'Valeurs', href: '/#valeurs' },
    { label: 'Services', href: '/#services' },
    { label: 'Contact', href: '/contact' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-primary-dark/80 backdrop-blur-sm'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Logo variant={isScrolled ? 'light' : 'dark'} size="sm" />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`font-medium transition-all duration-200 ${
                  isScrolled
                    ? 'text-gray-700 hover:text-primary-dark'
                    : 'text-white/90 hover:text-white hover:bg-white/10 px-3 py-2 rounded-lg'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Contact Info Desktop */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="tel:+213540867743"
              className={`flex items-center space-x-2 transition-colors ${
                isScrolled
                  ? 'text-primary-dark hover:text-primary-light'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              <Phone size={18} />
              <span className="text-sm font-medium">+213 (0)540 867 743</span>
            </a>
            <a
              href="/contact"
              className={`flex items-center space-x-2 transition-colors ${
                isScrolled
                  ? 'text-primary-dark hover:text-primary-light'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              <Mail size={18} />
              <span className="text-sm font-medium">Contact</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden p-2 transition-colors ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div
            className={`md:hidden py-4 animate-fade-in ${
              isScrolled
                ? 'border-t border-gray-200'
                : 'border-t border-white/20'
            }`}
          >
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`font-medium transition-colors ${
                    isScrolled
                      ? 'text-gray-700 hover:text-primary-dark'
                      : 'text-white/90 hover:text-white'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <div
                className={`pt-4 space-y-3 ${
                  isScrolled
                    ? 'border-t border-gray-200'
                    : 'border-t border-white/20'
                }`}
              >
                <a
                  href="tel:+213540867743"
                  className={`flex items-center space-x-2 ${
                    isScrolled ? 'text-primary-dark' : 'text-white/90'
                  }`}
                >
                  <Phone size={18} />
                  <span>+213 (0)540 867 743</span>
                </a>
                <a
                  href="mailto:rarehamena@gmail.com"
                  className={`flex items-center space-x-2 ${
                    isScrolled ? 'text-primary-dark' : 'text-white/90'
                  }`}
                >
                  <Mail size={18} />
                  <span>rarehamena@gmail.com</span>
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

