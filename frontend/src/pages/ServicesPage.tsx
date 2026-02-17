import { useQuery } from '@tanstack/react-query'
import { Stethoscope, Scissors, Syringe, Heart, Activity, Pill } from 'lucide-react'
import { servicesAPI } from '../lib/api'
import SEO from '../components/SEO'

export default function ServicesPage() {
  const { data: services, isLoading } = useQuery({
    queryKey: ['services'],
    queryFn: servicesAPI.getAll,
  })

  const defaultServices = [
    {
      icon: Stethoscope,
      name: 'Consulta General',
      description: 'Examen completo de salud y diagnóstico profesional',
      price: '$50.00',
    },
    {
      icon: Syringe,
      name: 'Vacunación',
      description: 'Plan completo de vacunación para todas las edades',
      price: '$30.00',
    },
    {
      icon: Activity,
      name: 'Cirugía',
      description: 'Procedimientos quirúrgicos con tecnología avanzada',
      price: '$200.00',
    },
    {
      icon: Heart,
      name: 'Emergencias',
      description: 'Atención de urgencias 24/7 los 365 días del año',
      price: '$100.00',
    },
    {
      icon: Scissors,
      name: 'Peluquería',
      description: 'Servicios de estética y cuidado personal',
      price: '$40.00',
    },
    {
      icon: Pill,
      name: 'Farmacia',
      description: 'Medicamentos y suplementos veterinarios',
      price: 'Variable',
    },
  ]

  return (
    <>
      <SEO
        title="Servicios Veterinarios - VeterinariaWEB"
        description="Servicios veterinarios completos: consultas, cirugía, vacunación, emergencias 24/7, peluquería y más. Atención profesional para tu mascota."
        keywords="servicios veterinarios, consulta veterinaria, cirugía veterinaria, vacunación mascotas, emergencias veterinarias, peluquería canina"
      />
      <div className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">Nuestros Servicios</h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Ofrecemos una amplia gama de servicios veterinarios para mantener a tu mascota saludable y feliz
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            <p className="mt-4 text-gray-600">Cargando servicios...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(services && services.length > 0 ? services : defaultServices).map((service: any, index: number) => {
              const Icon = service.icon || Stethoscope
              return (
                <div
                  key={service.id || index}
                  className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-8"
                >
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.name}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary">
                      {service.price ? `$${service.price}` : service.price}
                    </span>
                    <span className="text-sm text-gray-500">
                      {service.duration_minutes ? `${service.duration_minutes} min` : ''}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        <div className="mt-16 bg-primary/5 rounded-2xl p-8 md:p-12">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">¿Necesitas más información?</h2>
            <p className="text-lg text-gray-700 mb-6">
              Nuestro equipo está disponible para responder todas tus preguntas
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+15551234567"
                className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                Llamar Ahora
              </a>
              <a
                href="mailto:info@veterinariaweb.com"
                className="bg-white text-primary border-2 border-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
              >
                Enviar Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
