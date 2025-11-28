import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ContactForm from '@/components/ContactForm'

export const metadata = {
  title: 'Contact - REHAMENA',
  description: 'Contactez REHAMENA pour vos projets de réaménagement et construction. Demandez un devis gratuit.',
}

export default function ContactPage() {
  return (
    <>
      <Header />
      <ContactForm />
      <Footer />
    </>
  )
}

