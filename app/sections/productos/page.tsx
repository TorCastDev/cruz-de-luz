export default function Productos() {
  // Datos temporales - luego vendrán de la base de datos
  const productos = [
    { id: 1, nombre: "Producto Ejemplo 1", precio: 29.99, imagen: "https://via.placeholder.com/300" },
    { id: 2, nombre: "Producto Ejemplo 2", precio: 39.99, imagen: "https://via.placeholder.com/300" },
    { id: 3, nombre: "Producto Ejemplo 3", precio: 49.99, imagen: "https://via.placeholder.com/300" },
    { id: 4, nombre: "Producto Ejemplo 4", precio: 59.99, imagen: "https://via.placeholder.com/300" },
  ];

  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Nuestros Productos</h1>
          <p className="text-gray-600">Descubre nuestra selección exclusiva</p>
        </div>

        {/* Filtros - Por implementar */}
        <div className="mb-8 flex gap-4">
          <button className="px-4 py-2 bg-purple-700 text-white rounded-lg">
            Todos
          </button>
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300">
            Categoría 1
          </button>
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300">
            Categoría 2
          </button>
        </div>

        {/* Grid de Productos */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {productos.map((producto) => (
            <a 
              key={producto.id}
              href={`/productos/${producto.id}`}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition"
            >
              <img 
                src={producto.imagen} 
                alt={producto.nombre}
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2">{producto.nombre}</h3>
                <p className="text-2xl font-bold text-purple-700">
                  ${producto.precio}
                </p>
                <button className="w-full mt-4 bg-purple-700 text-white py-2 rounded-lg hover:bg-purple-800 transition">
                  Ver Detalles
                </button>
              </div>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}