import Header from '@/components/Header'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Values from '@/components/Values'
import Services from '@/components/Services'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <About />
      <Values />
      <Services />
      <Footer />
    </main>
  )
}

