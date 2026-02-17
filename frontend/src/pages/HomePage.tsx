import { Link } from 'react-router-dom'
import { Heart, Clock, Award, Users, Calendar, Shield } from 'lucide-react'
import SEO from '../components/SEO'

export default function HomePage() {
  return (
    <>
      <SEO />
      <div className="bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Cuidado Profesional para tus Mascotas
            </h1>
            <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
              Clínica veterinaria de confianza con más de 20 años de experiencia. 
              Atención especializada, tecnología de punta y amor por los animales.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="bg-primary text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary/90 transition-colors shadow-lg"
              >
                Registrarse Ahora
              </Link>
              <Link
                to="/services"
                className="bg-white text-primary px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-colors shadow-lg"
              >
                Ver Servicios
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">¿Por qué elegirnos?</h2>
          <p className="text-xl text-gray-600">Comprometidos con la salud y bienestar de tu mascota</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <Clock className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Atención 24/7</h3>
            <p className="text-gray-600">
              Disponibles las 24 horas del día, los 7 días de la semana para emergencias.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <Award className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Veterinarios Certificados</h3>
            <p className="text-gray-600">
              Equipo de profesionales altamente capacitados y especializados.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Tecnología Avanzada</h3>
            <p className="text-gray-600">
              Equipamiento de última generación para diagnósticos precisos.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <Heart className="h-8 w-8 text-primary" fill="currentColor" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Cuidado Compasivo</h3>
            <p className="text-gray-600">
              Tratamos a cada mascota con amor y dedicación como si fuera nuestra.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <Calendar className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Citas Online</h3>
            <p className="text-gray-600">
              Sistema de reservas en línea fácil y conveniente.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <Users className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Comunidad</h3>
            <p className="text-gray-600">
              Miles de clientes satisfechos confían en nosotros.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">¿Listo para cuidar a tu mascota?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Únete a nuestra comunidad y brinda a tu mascota el mejor cuidado veterinario.
          </p>
          <Link
            to="/register"
            className="bg-white text-primary px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors inline-block"
          >
            Crear Cuenta Gratis
          </Link>
        </div>
      </div>
    </>
  )
}
