export default function Proyectos() {
  const proyectos = [
    {
      id: 1,
      nombre: "Proyecto de práctica de HTML y CSS",
      descripcion: "Proyecto de práctica de HTML y CSS",
      fecha: "2022 — 2022",
    },
    {
      id: 2,
      nombre: "Proyecto de práctica de HTML y CSS",
      descripcion: "Proyecto de práctica de HTML y CSS",
      fecha: "2022 — 2022",
    },
    {
      id: 3,
      nombre: "Proyecto de práctica de HTML y CSS",
      descripcion: "Proyecto de práctica de HTML y CSS",
      fecha: "2022 — 2022",
    },
  ];
  return (
    <section id="proyectos" className="flex-1 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Proyectos</h2>
      {proyectos.map((proyecto) => (
        <div key={proyecto.id} className="mt-4">
          <h3 className="text-lg font-semibold text-gray-800">
            {proyecto.nombre}
          </h3>
          <p className="text-sm text-gray-500">{proyecto.fecha}</p>
          <p className="text-gray-600 mt-2 leading-relaxed">
            {proyecto.descripcion}
          </p>
        </div>
      ))}
    </section>
  );
}
