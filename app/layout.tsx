import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "AgroRAÍZ Malacatoya 🇳🇮",
  description: "Soluciones agrícolas profesionales en Nicaragua",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="bg-white text-gray-800">

        {/* NAVBAR */}
        <header className="fixed w-full bg-white shadow-md z-50">
          <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <img
                src="/images/logo.png"
                alt="AgroRAÍZ Logo"
                className="h-12 w-auto"
              />
              <span className="font-bold text-green-800 text-lg hidden sm:block">
                AgroRAÍZ
              </span>
            </Link>

            {/* Menú */}
            <nav className="flex items-center gap-5 font-semibold">

              <Link href="/" className="hover:text-green-700 transition">
                Inicio
              </Link>

              <Link href="/productos" className="hover:text-green-700 transition">
                Productos
              </Link>

              <a
                href="https://maps.app.goo.gl/DtBGMpqkPvgi6JwT6"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-red-600 transition"
              >
                Ubicación
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=100095019712049"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 transition"
              >
                Facebook
              </a>

              <a
                href="https://www.tiktok.com/@agroraiz_malacatoya"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black transition"
              >
                TikTok
              </a>

              <a
                href="https://api.whatsapp.com/send?phone=50585254466&text=Hola%20AgroRAÍZ,%20quiero%20información"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800 transition"
              >
                WhatsApp
              </a>

            </nav>
          </div>
        </header>

        {/* CONTENIDO */}
        <div className="pt-24">{children}</div>

      </body>
    </html>
  );
}
