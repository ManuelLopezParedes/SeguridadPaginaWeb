import Layout from '../components/layout/Layout'

export default function Home() {
  return (
    <Layout>
      <section className="bg-gradient-to-r from-pink-50 to-rose-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-pink-600 mb-4 tracking-tight">
            Florería Doña Petunia
          </h1>
          <p className="text-lg md:text-xl text-rose-700 mb-10 max-w-2xl mx-auto">
            Un rincón natural donde tus plantas florecen con amor y técnica.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-10">
          <div className="text-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="mx-auto h-10 w-10 text-pink-400 mb-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21"/>
            </svg>
            <h3 className="text-pink-600 font-semibold mb-2">Plantas seleccionadas</h3>
            <p className="text-gray-600 text-sm">Solo especies adaptadas al clima urbano.</p>
          </div>
          <div className="text-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="mx-auto h-10 w-10 text-pink-400 mb-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21.75 6.75a4.5 4.5 0 0 1-4.884 4.484c-1.076-.091-2.264.071-2.95.904l-7.152 8.684a2.548 2.548 0 1 1-3.586-3.586l8.684-7.152c.833-.686.995-1.874.904-2.95a4.5 4.5 0 0 1 6.336-4.486l-3.276 3.276a3.004 3.004 0 0 0 2.25 2.25l3.276-3.276c.256.565.398 1.192.398 1.852Z" />
            </svg>
            <h3 className="text-pink-600 font-semibold mb-2">Herramientas eficientes</h3>
            <p className="text-gray-600 text-sm">Todo lo que necesitas para cuidar tu jardín.</p>
          </div>
          <div className="text-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="mx-auto h-10 w-10 text-pink-400 mb-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 0 0 6.16-12.12A14.98 14.98 0 0 0 9.631 8.41m5.96 5.96a14.926 14.926 0 0 1-5.841 2.58m-.119-8.54a6 6 0 0 0-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 0 0-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 0 1-2.448-2.448 14.9 14.9 0 0 1 .06-.312m-2.24 2.39a4.493 4.493 0 0 0-1.757 4.306 4.493 4.493 0 0 0 4.306-1.758M16.5 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" />
            </svg>
            <h3 className="text-pink-600 font-semibold mb-2">Asesoría técnica</h3>
            <p className="text-gray-600 text-sm">Te ayudamos a elegir y cultivar con éxito.</p>
          </div>
        </div>

        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-pink-600 mb-4">¿Quiénes somos?</h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              En Doña Petunia cultivamos más que plantas: cultivamos comunidad, conocimiento y belleza. 
              Nuestra tienda ofrece insumos, asesoría técnica y productos seleccionados para jardinería urbana y doméstica.
            </p>
          </div>
          <div className="rounded-lg overflow-hidden shadow-md">
            <img
              src="/images/floreria.png"
              alt="Tienda de jardinería"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>
    </Layout>
  )
}