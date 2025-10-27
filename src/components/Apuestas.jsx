import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { apuestasService } from "../services/apiService";

const Apuestas = () => {
  const navigate = useNavigate();
  const [apuestas, setApuestas] = useState([]);
  const [loading, setLoading] = useState(true);

  // Cargar apuestas al montar el componente
  useEffect(() => {
    fetchApuestas();
  }, []);

  const fetchApuestas = async () => {
    try {
      setLoading(true);
      const data = await apuestasService.getApuestas();
      setApuestas(data);
    } catch (error) {
      console.error("Error cargando apuestas:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteApuesta = async (id) => {
    try {
      await apuestasService.deleteApuesta(id);
      await fetchApuestas();
    } catch (error) {
      console.error("Error al eliminar apuesta:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        {/* Título y botón de nueva apuesta */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Apuestas del Clásico
          </h1>
          <button
            onClick={() => navigate("/nueva-apuesta")}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
          >
            Realizar Apuesta
          </button>
        </div>

        {/* Lista de apuestas */}
        <div className="bg-white rounded-lg shadow-md">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              Todas las Apuestas
            </h2>
          </div>

          {loading ? (
            <div className="p-8 text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-500">Cargando apuestas...</p>
            </div>
          ) : apuestas.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              No hay apuestas registradas aún.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Usuario
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Resultado Predicho
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Fecha
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {apuestas.map((apuesta) => (
                    <tr key={apuesta.idApuesta} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {apuesta.idApuesta}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {apuesta.usuario}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {apuesta.resultado}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(apuesta.fecha).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button
                          onClick={() => handleDeleteApuesta(apuesta.idApuesta)}
                          className="text-red-600 cursor-pointer hover:text-red-900 transition-colors"
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Apuestas;
