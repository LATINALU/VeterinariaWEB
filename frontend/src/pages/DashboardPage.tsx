import { useQuery } from '@tanstack/react-query'
import { Heart, Calendar, PawPrint, Activity } from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import { petsAPI, appointmentsAPI } from '../lib/api'
import SEO from '../components/SEO'
import { Link } from 'react-router-dom'

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user)

  const { data: pets } = useQuery({
    queryKey: ['pets'],
    queryFn: petsAPI.getAll,
  })

  const { data: appointments } = useQuery({
    queryKey: ['appointments'],
    queryFn: appointmentsAPI.getAll,
  })

  const stats = [
    {
      name: 'Mascotas Registradas',
      value: pets?.length || 0,
      icon: PawPrint,
      color: 'bg-blue-500',
    },
    {
      name: 'Citas Programadas',
      value: appointments?.filter((a: any) => a.status === 'scheduled').length || 0,
      icon: Calendar,
      color: 'bg-green-500',
    },
    {
      name: 'Citas Completadas',
      value: appointments?.filter((a: any) => a.status === 'completed').length || 0,
      icon: Activity,
      color: 'bg-purple-500',
    },
  ]

  return (
    <>
      <SEO
        title="Dashboard - VeterinariaWEB"
        description="Panel de control de tu cuenta en VeterinariaWEB"
      />
      <div className="min-h-screen bg-gray-50">
        <div className="bg-gradient-to-r from-primary to-blue-600 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold mb-2">Bienvenido, {user?.full_name}</h1>
            <p className="text-blue-100">Gestiona la salud de tus mascotas desde aquí</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {stats.map((stat) => (
              <div key={stat.name} className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.name}</p>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`${stat.color} p-3 rounded-lg`}>
                    <stat.icon className="h-8 w-8 text-white" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Mis Mascotas</h2>
                <Link
                  to="/pets"
                  className="text-primary hover:text-primary/80 font-medium"
                >
                  Ver todas
                </Link>
              </div>
              {pets && pets.length > 0 ? (
                <div className="space-y-4">
                  {pets.slice(0, 3).map((pet: any) => (
                    <div key={pet.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                      <div className="bg-primary/10 p-3 rounded-full">
                        <PawPrint className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{pet.name}</h3>
                        <p className="text-sm text-gray-600">{pet.species} - {pet.breed || 'Sin raza'}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <PawPrint className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600 mb-4">No tienes mascotas registradas</p>
                  <Link
                    to="/pets"
                    className="inline-block bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90"
                  >
                    Agregar Mascota
                  </Link>
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Próximas Citas</h2>
                <Link
                  to="/appointments"
                  className="text-primary hover:text-primary/80 font-medium"
                >
                  Ver todas
                </Link>
              </div>
              {appointments && appointments.length > 0 ? (
                <div className="space-y-4">
                  {appointments.slice(0, 3).map((appointment: any) => (
                    <div key={appointment.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                      <div className="bg-green-100 p-3 rounded-full">
                        <Calendar className="h-6 w-6 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{appointment.reason}</h3>
                        <p className="text-sm text-gray-600">
                          {new Date(appointment.appointment_date).toLocaleDateString('es-ES')}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        appointment.status === 'scheduled' ? 'bg-blue-100 text-blue-800' :
                        appointment.status === 'completed' ? 'bg-green-100 text-green-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {appointment.status}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600 mb-4">No tienes citas programadas</p>
                  <Link
                    to="/appointments"
                    className="inline-block bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90"
                  >
                    Agendar Cita
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
