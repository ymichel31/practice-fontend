import Link from "next/link";
export default function navBar() {
  return (
    <nav className="w-full bg-gray-100 border-b border-gray-300 py-4">
      <div className="max-w-4xl mx-auto flex justify-between items-center px-4">
        <h1 className="text-xl font-semibold">Mi Sitio Web</h1>

        <ul className="flex gap-6 text-gray-700">
          <Link href="/#inicio" className="hover:text-blue-600">
            Inicio
          </Link>
          <Link href="/#proyectos" className="hover:text-blue-600">
            Proyectos
          </Link>
          <Link href="/#teachers" className="hover:text-blue-600">
            teachers
          </Link>
          <Link href="/contacto" className="hover:text-blue-600">
            Contacto
          </Link>
        </ul>
      </div>
    </nav>
  );
}
