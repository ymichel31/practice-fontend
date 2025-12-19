export default function Studies() {
  const estudios = [
    {
      nombre: "Fundamentos de Desarrollo Web",
      descripcion:
        "HTML, CSS, JavaScript, React y Next.js con enfoque en proyectos reales.",
      fecha: "En curso — 2025",
    },
    {
      nombre: "Marketing Digital y Redes Sociales",
      descripcion:
        "Publicidad digital, estrategia en redes y creación de contenido.",
      fecha: "Platzi — 2022",
    },
  ];
  return (
    <section id="articulos" className="flex-1 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Education</h2>
      {estudios.map((estudio) => (
        <div key={estudio.nombre} className="mt-4">
          <h3 className="text-lg font-semibold text-gray-800">
            {estudio.nombre}
          </h3>
          <p className="text-sm text-gray-500">{estudio.fecha}</p>
          <p className="text-gray-600 mt-2 leading-relaxed">
            {estudio.descripcion}
          </p>
        </div>
      ))}
    </section>
  );
}
