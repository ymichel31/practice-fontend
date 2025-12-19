export default function ExperienciaLaboral() {
  const experienciaLaboral = [
    {
      empresa: "Tienda Deportiva",
      cargo: "Gerente de Ventas",
      fecha: "2022 — Actualidad",
      descripcion:
        "Gestión de ventas online, marketing digital y atención al cliente.",
    },
    {
      empresa: "Creadora de Contenido",
      cargo: "Creadora de Contenido",
      fecha: "2020 — 2022",
      descripcion:
        "Creación de contenido para redes sociales enfocadas en bienestar animal.",
    },
  ];
  return (
    <section id="experiencia" className="flex-1 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Experiencia Laboral</h2>
      {experienciaLaboral.map((experiencia) => (
        <div key={experiencia.empresa} className="mt-4">
          <h3 className="text-lg font-semibold text-gray-800">
            {experiencia.cargo}
          </h3>
          <p className="text-sm text-gray-500">{experiencia.fecha}</p>
          <p className="text-gray-600 mt-2 leading-relaxed">
            {experiencia.descripcion}
          </p>
        </div>
      ))}
    </section>
  );
}
