import Link from 'next/link';
import { useEffect, useState } from 'react';
import { jwtDecode } from 'jwt-decode';

export default function Header() {
  const [user, setUser] = useState(null);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUser(decoded);
      } catch (error) {
        console.error('Token inválido:', error);
        localStorage.removeItem('token');
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    window.location.href = '/'; // Redirige al inicio
  };

  return (
    <header
      className="bg-white shadow-sm"
      style={{
        backgroundColor: '#000000',
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='88' height='24' viewBox='0 0 88 24'%3E%3Cg fill-rule='evenodd'%3E%3Cg id='autumn' fill='%23d9f1b3' fill-opacity='0.16'%3E%3Cpath d='M10 0l30 15 2 1V2.18A10 10 0 0 0 41.76 0H39.7a8 8 0 0 1 .3 2.18v10.58L14.47 0H10zm31.76 24a10 10 0 0 0-5.29-6.76L4 1 2 0v13.82a10 10 0 0 0 5.53 8.94L10 24h4.47l-6.05-3.02A8 8 0 0 1 4 13.82V3.24l31.58 15.78A8 8 0 0 1 39.7 24h2.06zM78 24l2.47-1.24A10 10 0 0 0 86 13.82V0l-2 1-32.47 16.24A10 10 0 0 0 46.24 24h2.06a8 8 0 0 1 4.12-4.98L84 3.24v10.58a8 8 0 0 1-4.42 7.16L73.53 24H78zm0-24L48 15l-2 1V2.18A10 10 0 0 1 46.24 0h2.06a8 8 0 0 0-.3 2.18v10.58L73.53 0H78z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="text-xl font-bold text-pink-400">
            Floreria Doña Petunia
          </Link>

          <div className="flex space-x-4 items-center">
            {!user ? (
              <>
                <Link
                  href="/login"
                  className="text-pink-400 px-4 rounded-md hover:bg-pink-400 hover:text-white transition-colors duration-400"
                >
                  Iniciar Sesión
                </Link>
                <Link
                  href="/register"
                  className="text-pink-400 px-4 rounded-md hover:bg-pink-400 hover:text-white transition-colors duration-300"
                >
                  Registrarse
                </Link>
              </>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setShowMenu(!showMenu)}
                  className="text-pink-400 px-4 py-2 rounded-md hover:bg-pink-400 hover:text-white transition-colors duration-300"
                >
                  Perfil
                </button>
                {showMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-pink-50 border border-pink-200 rounded-md shadow-lg z-10">
                    <div className="px-4 py-2 text-sm text-gray-700">
                      <p><strong>Nombre:</strong> {user.nombre}</p>
                      <p><strong>Rol:</strong> {user.rol}</p>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-100"
                    >
                      Cerrar sesión
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}