import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-primary-dark mb-4">404</h1>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Service non trouvé
        </h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          Le service que vous recherchez n'existe pas ou a été déplacé.
        </p>
        <Link
          href="/#services"
          className="inline-flex items-center space-x-2 px-6 py-3 bg-primary-dark text-white font-semibold rounded-lg hover:bg-primary-light transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Retour aux services</span>
        </Link>
      </div>
    </div>
  )
}

