import Proyectos from "@/components/projects";
import ExperienciaLaboral from "@/components/experienciaLaboral";
import Teachers from "@/components/teachers";
import Studies from "@/components/studies";

export default function HomePage() {
  return (
    <>
      <header id="inicio" className="px-9 py-30 text-center max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold">Página Principal</h1>
        <p className="text-gray-700 mt-3">
          Bienvenido a mi sitio web de práctica. Aquí encontrarás mis proyectos,
          artículos y formas de contacto.
        </p>
      </header>

      <div className="flex gap-6 p-8">
        <Proyectos />
        <ExperienciaLaboral />
        <Studies />
      </div>
      <Teachers />
    </>
  );
}
