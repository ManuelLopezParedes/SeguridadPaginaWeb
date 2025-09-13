import Layout from "../components/layout/Layout"
import { useState } from 'react'
import { useRouter } from 'next/router';

export default function Register() {

  const router = useRouter();

  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage('')

    // Validación básica
    if (formData.password !== formData.confirmPassword) {
      setMessage('Las contraseñas no coinciden')
      setIsLoading(false)
      return
    }

    if (formData.password.length < 8){
      setMessage("la contraseña debe de tener minimo 8 caracteres")
      setIsLoading(false)
      return;
    }

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nombre: formData.nombre,
          email: formData.email,
          password: formData.password
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setMessage('Usuario creado exitosamente. Redirigiendo...');
        // Limpiar formulario
        setFormData({
          nombre: '',
          email: '',
          password: '',
          confirmPassword: ''
        });
        setTimeout(() => {
        router.push('/login');
        }, 2000);
      } else {
        setMessage(data.message || 'Error al crear usuario')
      }
    } catch (error) {
      setMessage('Error de conexión')
      console.error('Error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Layout>
      <section className="bg-pink-50 min-h-screen flex items-center justify-center py-20">
        <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
          <h1 className="text-3xl font-bold text-pink-600 mb-6 text-center">
            Crear cuenta
          </h1>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nombre completo
              </label>
              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-pink-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-400"
                placeholder="Tu nombre"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Correo electrónico
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-pink-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-400"
                placeholder="tucorreo@ejemplo.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Contraseña
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-pink-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-400"
                placeholder="••••••••"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Confirmar contraseña
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-pink-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-400"
                placeholder="••••••••"
                required
              />
            </div>
            {message && (
              <div className={`p-2 rounded-md text-center ${
                message.includes('Usuario creado exitosamente') 
                  ? 'bg-green-100 text-pink-400' 
                  : 'bg-red-100 text-red-700'
              }`}>
                {message}
              </div>
            )}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-pink-400 text-white py-2 rounded-md hover:bg-pink-500 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Creando cuenta...' : 'Crear cuenta'}
            </button>
          </form>
          <p className="text-sm text-gray-600 mt-6 text-center">
            ¿Ya tienes cuenta?{' '}
            <a href="/login" className="text-pink-500 hover:underline">
              Inicia sesión
            </a>
          </p>
        </div>
      </section>
    </Layout>
  )
}