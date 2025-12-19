export default function Contacto() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-center mb-4">Contacto</h1>
      <p className="text-gray-700 text-center mb-4">
        Si tienes alguna pregunta o necesitas contactarme, puedes hacerlo a
        través de los siguientes medios:
      </p>

      <form className="max-w-2xl mx-auto p-6 bg-white rounded shadow">
        <div className="mb-4">
          <label
            className="block text-gray-700 font-bold mb-2"
            htmlFor="nombre"
          >
            Nombre
          </label>
          <input
            className="w-full p-2 border border-gray-300 rounded"
            type="text"
            id="nombre"
            placeholder="Nombre"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-bold mb-2" htmlFor="email">
            Email
          </label>
          <input
            className="w-full p-2 border border-gray-300 rounded"
            type="email"
            id="email"
            placeholder="Email"
          />
        </div>

        <div className="mb-4">
          <label
            className="block text-gray-700 font-bold mb-2"
            htmlFor="mensaje"
          >
            Mensaje
          </label>
          <textarea
            className="w-full p-2 border border-gray-300 rounded resize-none"
            id="mensaje"
            placeholder="Mensaje"
            rows={4}
          />
        </div>

        <button
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          type="submit"
        >
          Enviar
        </button>
      </form>
    </div>
  );
}
