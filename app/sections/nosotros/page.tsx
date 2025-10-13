export default function Nosotros() {
  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-purple-700 to-blue-600 text-white rounded-lg p-12 mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Sobre Nosotros</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Comprometidos con la excelencia y tu satisfacción desde el primer día
          </p>
        </div>

        {/* Historia */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold mb-4">Nuestra Historia</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Cruz de Luz nació con la visión de llevar productos de calidad excepcional 
            a todos nuestros clientes. Desde nuestros inicios, nos hemos dedicado a 
            seleccionar cuidadosamente cada artículo que ofrecemos.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Con años de experiencia en el mercado, hemos construido una reputación 
            basada en la confianza, calidad y servicio al cliente excepcional.
          </p>
        </div>

        {/* Valores */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🎯</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Misión</h3>
            <p className="text-gray-600">
              Ofrecer productos excepcionales que mejoren la vida de nuestros clientes
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">👁️</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Visión</h3>
            <p className="text-gray-600">
              Ser la primera opción para quienes buscan calidad y confianza
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">⭐</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Valores</h3>
            <p className="text-gray-600">
              Honestidad, calidad, compromiso y servicio excepcional
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-purple-700 text-white rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">¿Quieres conocer más?</h2>
          <p className="mb-6">Estamos aquí para ayudarte</p>
          <a 
            href="/contacto"
            className="bg-white text-purple-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition inline-block"
          >
            Contáctanos
          </a>
        </div>
      </div>
    </main>
  );
}