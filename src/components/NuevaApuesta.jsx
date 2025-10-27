import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apuestasService } from "../services/apiService";

const NuevaApuesta = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [newApuesta, setNewApuesta] = useState({
    idApuesta: 0,
    usuario: "",
    resultado: "",
    fecha: new Date().toISOString().split("T")[0],
  });

  const handleSubmitApuesta = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await apuestasService.createApuesta(newApuesta);
      navigate("/apuestas");
    } catch (error) {
      console.error("Error al crear apuesta:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewApuesta((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        {/* Título y navegación */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Crear Nueva Apuesta
          </h1>
          <button
            onClick={() => navigate("/apuestas")}
            className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition-colors cursor-pointer"
          >
            ← Ver Apuestas
          </button>
        </div>

        {/* Formulario de nueva apuesta */}
        <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto">
          <h2 className="text-2xl font-semibold mb-6 text-center">
            Realiza tu Apuesta
          </h2>

          <form onSubmit={handleSubmitApuesta} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tu Nombre
              </label>
              <input
                type="text"
                name="usuario"
                value={newApuesta.usuario}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-700"
                placeholder="Ingresa tu nombre"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Resultado Predicho
              </label>
              <input
                type="text"
                name="resultado"
                value={newApuesta.resultado}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700"
                placeholder="Ej: Barcelona 2-1 Real Madrid"
              />
              <p className="text-sm text-gray-500 mt-1">
                Formato sugerido: Equipo Local X-Y Equipo Visitante
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fecha del Partido
              </label>
              <input
                type="date"
                name="fecha"
                value={newApuesta.fecha}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700"
              />
            </div>

            {/* Botones de acción */}
            <div className="flex space-x-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {loading ? "Creando..." : "Crear Apuesta"}
              </button>
              <button
                type="button"
                onClick={() => navigate("/apuestas")}
                className="flex-1 bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition-colors cursor-pointer"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NuevaApuesta;
