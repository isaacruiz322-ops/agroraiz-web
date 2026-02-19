export default function Productos() {
  return (
    <main className="relative min-h-screen bg-gradient-to-b from-green-50 via-white to-green-100">

      {/* WhatsApp flotante */}
      <a
        href="https://api.whatsapp.com/send?phone=50585254466&text=Hola%20AgroRAÍZ,%20quiero%20información"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-2xl transition transform hover:scale-110 z-50"
      >
        💬
      </a>

      {/* HERO */}
      <section className="text-center py-20 px-6 bg-white">
        <h1 className="text-5xl font-extrabold text-green-800 mb-6">
          AgroRAÍZ Malacatoya 🇳🇮
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Soluciones agrícolas profesionales para productores de toda Nicaragua.
          Calidad, asesoría técnica y respaldo en cada etapa del cultivo.
        </p>
      </section>

      {/* PRODUCTOS */}
      <section className="py-16 px-6">
        <h2 className="text-4xl font-bold text-center text-green-800 mb-16">
          Nuestros Productos
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">

          {[
            {
              titulo: "🌱 Nutrición Vegetal",
              descripcion: "Fertilizantes edáficos y foliares para potenciar el rendimiento del cultivo.",
              imagen: "/images/productos/nutricion.jpg",
              boton: "Cotizar Nutrición",
              color: "bg-green-700 hover:bg-green-800",
              mensaje: "Hola AgroRAÍZ, quiero cotizar fertilizantes y nutrición vegetal",
            },
            {
              titulo: "🐛 Control de Plagas",
              descripcion: "Soluciones integrales para proteger tu inversión agrícola.",
              imagen: "/images/productos/control-plagas.jpg",
              boton: "Tengo problema de plaga",
              color: "bg-yellow-500 hover:bg-yellow-600 text-black",
              mensaje: "Hola AgroRAÍZ, tengo un problema de plagas en mi cultivo",
            },
            {
              titulo: "🌿 Herbicidas",
              descripcion: "Control eficiente de malezas en diferentes etapas del cultivo.",
              imagen: "/images/productos/herbicidas.jpg",
              boton: "Cotizar Herbicidas",
              color: "bg-green-800 hover:bg-green-900",
              mensaje: "Hola AgroRAÍZ, quiero cotizar herbicidas",
            },
            {
              titulo: "🧪 Fungicidas - Bactericidas",
              descripcion: "Protección especializada contra hongos y enfermedades bacterianas.",
              imagen: "/images/productos/fungicidas.jpg",
              boton: "Cotizar Protección",
              color: "bg-blue-700 hover:bg-blue-800",
              mensaje: "Hola AgroRAÍZ, necesito fungicidas o bactericidas",
            },
            {
              titulo: "🌎 Productos Biológicos",
              descripcion: "Alternativas ecológicas para una agricultura sostenible.",
              imagen: "/images/productos/biologicos.jpg",
              boton: "Cotizar Biológicos",
              color: "bg-emerald-600 hover:bg-emerald-700",
              mensaje: "Hola AgroRAÍZ, quiero productos biológicos",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <img
                src={item.imagen}
                alt={item.titulo}
                className="w-full h-52 object-cover"
              />

              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {item.titulo}
                </h3>
                <p className="text-gray-600 mb-6">
                  {item.descripcion}
                </p>

                <a
                  href={`https://api.whatsapp.com/send?phone=50585254466&text=${encodeURIComponent(item.mensaje)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-block ${item.color} text-white px-6 py-3 rounded-xl font-semibold transition transform hover:scale-105`}
                >
                  {item.boton}
                </a>
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* SOBRE NOSOTROS */}
      <section className="bg-white py-20 px-6 text-center">
        <h2 className="text-3xl font-bold text-green-800 mb-6">
          Sobre Nosotros
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
          Somos un agroservicio nicaragüense comprometido con el crecimiento del productor.
          Nuestra misión es brindar soluciones técnicas confiables con atención personalizada y respaldo profesional.
        </p>
      </section>

      {/* CONTADORES */}
      <section className="bg-green-700 text-white py-16 px-6 text-center">
        <div className="grid md:grid-cols-3 gap-10 max-w-4xl mx-auto">
          <div>
            <h3 className="text-4xl font-bold">+500</h3>
            <p>Productores Atendidos</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold">+10</h3>
            <p>Años de Experiencia</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold">100%</h3>
            <p>Compromiso y Calidad</p>
          </div>
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section className="py-20 px-6 bg-green-50">
        <h2 className="text-3xl font-bold text-center text-green-800 mb-12">
          Lo que dicen nuestros clientes
        </h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-white p-6 rounded-2xl shadow">
            <p className="text-gray-600 italic">
              "Excelente asesoría técnica, siempre atentos y con soluciones efectivas."
            </p>
            <h4 className="mt-4 font-bold text-green-800">
              – Productor de Managua
            </h4>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow">
            <p className="text-gray-600 italic">
              "Productos de calidad y resultados visibles en el rendimiento del cultivo."
            </p>
            <h4 className="mt-4 font-bold text-green-800">
              – Productor de Granada
            </h4>
          </div>
        </div>
      </section>

      {/* LLAMADO FINAL */}
      <section className="text-center py-20 px-6 bg-white">
        <h2 className="text-3xl font-bold text-green-800 mb-6">
          ¿Listo para mejorar tu cultivo?
        </h2>
        <a
          href="https://api.whatsapp.com/send?phone=50585254466&text=Hola%20AgroRAÍZ,%20quiero%20asesoría"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-700 hover:bg-green-800 text-white px-8 py-4 rounded-xl text-lg font-semibold transition transform hover:scale-105"
        >
          Contáctanos por WhatsApp
        </a>
      </section>

    </main>
  );
}
