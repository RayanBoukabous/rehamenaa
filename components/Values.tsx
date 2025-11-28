'use client'

export default function Values() {
  const values = [
    {
      title: 'CRÉATIVITÉ',
      description:
        'Nous croyons en l\'innovation et l\'originalité dans chaque projet. Notre équipe apporte des solutions créatives et sur mesure pour transformer vos idées en réalité, en alliant esthétique moderne et fonctionnalité.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path
            d="M12 2L14 9L21 10L14 11L12 18L10 11L3 10L10 9L12 2Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      ),
    },
    {
      title: 'ENGAGEMENT',
      description:
        'Notre engagement envers nos clients est total. Nous nous investissons pleinement dans chaque projet, de la conception à la réalisation, en garantissant un suivi personnalisé et une communication transparente à chaque étape.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path
            d="M12 6C9 6 7 8 7 11C7 14 9 16 12 16C15 16 17 14 17 11C17 8 15 6 12 6Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d="M12 10L13 13L16 14L13 15L12 18L11 15L8 14L11 13L12 10Z"
            fill="currentColor"
          />
        </svg>
      ),
    },
    {
      title: 'INCLUSION',
      description:
        'Nous favorisons un environnement de travail collaboratif où chaque membre de l\'équipe contribue avec ses compétences. Cette approche inclusive nous permet de proposer des solutions complètes et adaptées à tous les besoins.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <circle cx="9" cy="9" r="4" stroke="currentColor" strokeWidth="1.5" fill="none" />
          <circle cx="15" cy="9" r="4" stroke="currentColor" strokeWidth="1.5" fill="none" />
          <path
            d="M5 19C5 16 7 14 9 14C11 14 13 16 13 19"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M11 19C11 16 13 14 15 14C17 14 19 16 19 19"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M9 14C11 14 13 15 15 15C17 15 19 14 21 14"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      title: 'EXCELLENCE',
      description:
        'La recherche de l\'excellence guide chacune de nos actions. Nous utilisons des matériaux de première qualité, suivons les meilleures pratiques du secteur et maintenons des standards élevés pour garantir des résultats durables et remarquables.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path
            d="M12 2L15 9L22 10L15 11L12 18L9 11L2 10L9 9L12 2Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" fill="none" />
        </svg>
      ),
    },
    {
      title: 'CONFIANCE',
      description:
        'La confiance est au cœur de nos relations. Nous construisons des partenariats durables basés sur la transparence, la fiabilité et le respect mutuel. Chaque engagement pris est tenu, chaque promesse est honorée.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path
            d="M12 4L18 7V13C18 17 14 19 12 19C10 19 6 17 6 13V7L12 4Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d="M9 12L11 14L15 10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      title: 'PASSION',
      description:
        'Notre passion pour le métier se reflète dans chaque détail de nos réalisations. Nous aimons ce que nous faisons et cette passion se traduit par un travail soigné, une attention particulière aux détails et un souci constant de satisfaire nos clients.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path
            d="M12 6C10 6 8 7 7 9C6 11 7 13 9 14L12 18L15 14C17 13 18 11 17 9C16 7 14 6 12 6Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <circle cx="12" cy="11" r="1.5" fill="currentColor" />
        </svg>
      ),
    },
  ]

  return (
    <section id="valeurs" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Nos Valeurs
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-dark to-accent-purple mx-auto" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-primary-dark via-primary-dark to-primary-light text-white rounded-lg p-6 border border-primary-light/20 hover:border-primary-light/40 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              {/* Icon */}
              <div className="w-10 h-10 text-white/90 mb-4 transition-transform duration-300 hover:scale-110">
                {value.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-3">
                {value.title}
              </h3>

              {/* Description */}
              <p className="text-white/80 text-sm leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>

        {/* Banner Section */}
        <div className="bg-primary-dark rounded-lg p-8 sm:p-12 text-center">
          <p className="text-white text-lg sm:text-xl leading-relaxed mb-4">
            L'entreprise place la qualité au cœur de son engagement, refusant les solutions standardisées.
          </p>
          <p className="text-white text-lg sm:text-xl font-semibold leading-relaxed">
            REHAMENA conçoit des projets sur mesure, avec précision, rigueur et fierté.
          </p>
        </div>
      </div>
    </section>
  )
}
