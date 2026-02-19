import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">

      {/* HERO PRINCIPAL */}
      <section className="h-screen flex items-center justify-center text-center px-6 bg-gradient-to-br from-[#1B5E20] via-[#2E7D32] to-[#6D4C41]">

        <div className="max-w-4xl text-white">

          <img
            src="/images/logo.png"
            alt="Logo AgroRAÍZ Malacatoya"
            className="mx-auto mb-8 w-32 md:w-40"
          />

          <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
            AgroRAÍZ Malacatoya 🇳🇮
          </h1>

          <p className="text-lg md:text-xl text-gray-200 mb-10">
            Soluciones agrícolas profesionales para productores de Nicaragua.
            Calidad, respaldo técnico y compromiso real con el campo.
          </p>

          <div className="flex flex-col md:flex-row justify-center gap-6">

            <Link
              href="/productos"
              className="bg-[#FBC02D] hover:bg-yellow-400 text-black px-8 py-4 rounded-xl font-semibold transition duration-300 shadow-lg"
            >
              Ver Productos
            </Link>

            <a
              href="https://api.whatsapp.com/send?phone=505852544668&text=Hola%20AgroRAIZ%20Malacatoya,%20quiero%20más%20información."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-gray-200 text-[#1B5E20] px-8 py-4 rounded-xl font-semibold transition duration-300 shadow-lg"
            >
              Contactar por WhatsApp
            </a>

          </div>
        </div>
      </section>

      {/* REDES SOCIALES */}
      <section className="py-20 px-6 text-center bg-gray-50">

        <h2 className="text-3xl font-bold text-green-800 mb-8">
          Síguenos en Redes Sociales 📲
        </h2>

        <div className="flex justify-center gap-6 flex-wrap">

          <a
            href="https://www.facebook.com/profile.php?id=100095019712049"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            Facebook
          </a>

          <a
            href="https://tiktok.com/@agroraiz_malacatoya"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            TikTok
          </a>

        </div>
      </section>

      {/* UBICACIÓN */}
      <section className="py-20 px-6 text-center bg-white">

        <h2 className="text-3xl font-bold text-green-800 mb-6">
          Nuestra Ubicación 📍
        </h2>

        <p className="text-gray-700 text-lg mb-8">
          Malacatoya, Granada, Nicaragua 🇳🇮
        </p>

        <a
          href="https://maps.app.goo.gl/DtBGMpqkPvgi6JwT6"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-semibold transition"
        >
          Abrir en Google Maps
        </a>

      </section>

      {/* FOOTER */}
      <footer className="text-center py-10 bg-green-900 text-white">
        © {new Date().getFullYear()} AgroRAÍZ Malacatoya 🇳🇮 | Nicaragua
      </footer>

    </main>
  );
}
