import Layout from '../components/layout/Layout';
import { useState } from 'react';
import { useRouter } from 'next/router';

export default function Login() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        // Guardar token (puedes usar cookies si prefieres)
        localStorage.setItem('token', data.token);
        setMessage('Inicio de sesión exitoso. Redirigiendo...');
        setTimeout(() => {
          router.push('/'); // o la ruta protegida que definas
        }, 2000);
      } else {
        setMessage(data.message || 'Credenciales inválidas');
      }
    } catch (error) {
      console.error('Error al iniciar sesión:', error);
      setMessage('Error de conexión');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout>
      <section className="bg-pink-50 min-h-screen flex items-center justify-center py-20">
        <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
          <h1 className="text-3xl font-bold text-pink-600 mb-6 text-center">
            Iniciar Sesión
          </h1>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Correo
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-pink-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-400"
                placeholder="Ingresa tu correo"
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
            {message && (
              <div className={`p-2 rounded-md text-center ${
                message.includes('exitoso')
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
              {isLoading ? 'Ingresando...' : 'Entrar'}
            </button>
          </form>
          <p className="text-sm text-gray-600 mt-6 text-center">
            ¿No tienes cuenta?{' '}
            <a href="/register" className="text-pink-500 hover:underline">
              Regístrate aquí
            </a>
          </p>
        </div>
      </section>
    </Layout>
  );
}