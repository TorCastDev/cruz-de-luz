export default function ProductoDetalle({ params }: { params: { id: string } }) {
  // Datos temporales - luego vendrán de la base de datos usando params.id
  const producto = {
    id: params.id,
    nombre: "Producto Ejemplo",
    precio: 49.99,
    descripcion: "Este es un producto de alta calidad que cumple con todos los estándares. Perfecto para tus necesidades diarias.",
    imagen: "https://via.placeholder.com/600",
    stock: 15,
    caracteristicas: [
      "Material de alta calidad",
      "Durabilidad garantizada",
      "Diseño moderno",
      "Fácil de usar"
    ]
  };

  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm text-gray-600">
          <a href="/" className="hover:text-purple-700">Inicio</a>
          {" > "}
          <a href="/productos" className="hover:text-purple-700">Productos</a>
          {" > "}
          <span className="text-gray-900">{producto.nombre}</span>
        </div>

        {/* Producto */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Imagen */}
            <div>
              <img 
                src={producto.imagen}
                alt={producto.nombre}
                className="w-full rounded-lg"
              />
            </div>

            {/* Información */}
            <div>
              <h1 className="text-3xl font-bold mb-4">{producto.nombre}</h1>
              <p className="text-4xl font-bold text-purple-700 mb-6">
                ${producto.precio}
              </p>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {producto.descripcion}
              </p>

              {/* Características */}
              <div className="mb-6">
                <h3 className="font-semibold mb-2">Características:</h3>
                <ul className="space-y-2">
                  {producto.caracteristicas.map((caracteristica, index) => (
                    <li key={index} className="flex items-center">
                      <span className="text-green-500 mr-2">✓</span>
                      {caracteristica}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stock */}
              <div className="mb-6">
                <p className="text-sm text-gray-600">
                  Stock disponible: <span className="font-semibold text-green-600">{producto.stock} unidades</span>
                </p>
              </div>

              {/* Cantidad y Botón */}
              <div className="flex gap-4 items-center mb-6">
                <div className="flex items-center border rounded-lg">
                  <button className="px-4 py-2 hover:bg-gray-100">-</button>
                  <span className="px-4 py-2 border-x">1</span>
                  <button className="px-4 py-2 hover:bg-gray-100">+</button>
                </div>
                <button className="flex-1 bg-purple-700 text-white py-3 rounded-lg font-semibold hover:bg-purple-800 transition">
                  Agregar al Carrito
                </button>
              </div>

              {/* Compra rápida */}
              <button className="w-full border-2 border-purple-700 text-purple-700 py-3 rounded-lg font-semibold hover:bg-purple-50 transition">
                Comprar Ahora
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}