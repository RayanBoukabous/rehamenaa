import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getServiceBySlug, services } from '@/lib/servicesData'
import ServiceDetail from '@/components/ServiceDetail'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const service = getServiceBySlug(params.slug)

  if (!service) {
    return {
      title: 'Service non trouvé',
    }
  }

  return {
    title: `${service.title} - REHAMENA`,
    description: service.description,
  }
}

export default function ServicePage({
  params,
}: {
  params: { slug: string }
}) {
  const service = getServiceBySlug(params.slug)

  if (!service) {
    notFound()
  }

  return (
    <>
      <Header />
      <ServiceDetail service={service} />
      <Footer />
    </>
  )
}

