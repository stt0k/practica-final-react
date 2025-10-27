import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { equiposService } from "../services/apiService";

const JugadorDetalle = () => {
  const { jugadorId } = useParams();
  const [jugador, setJugador] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJugador = async () => {
      try {
        // Obtener detalles del jugador desde la API
        const jugadorData = await equiposService.getJugadorDetalles(jugadorId);
        setJugador(jugadorData);
      } catch (error) {
        console.error("Error cargando jugador:", error);
        setJugador(null);
      } finally {
        setLoading(false);
      }
    };

    fetchJugador();
  }, [jugadorId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-500">Cargando detalles del jugador...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header del jugador */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          {/* Imagen del jugador centrada */}
          <div className="text-center mb-8">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden bg-gray-100 shadow-xl">
              {jugador.imagen ? (
                <img
                  src={jugador.imagen}
                  alt={jugador.nombre}
                  className="w-full h-full object-cover"
                />
              ) : null}
              <div
                className={`w-full h-full rounded-full flex items-center justify-center font-bold text-4xl text-white ${
                  jugador.idEquipo === 1 ? "bg-red-600" : "bg-purple-600"
                } ${jugador.imagen ? "hidden" : ""}`}
              >
                {jugador.nombre.charAt(0)}
              </div>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-3">
              {jugador.nombre}
            </h1>
            <p className="text-xl text-gray-600 mb-2">{jugador.posicion}</p>
            <p className="text-lg text-gray-500">{jugador.pais}</p>
          </div>

          {/* Estadísticas básicas */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-3xl font-bold text-blue-600">
                {jugador.fechaNacimiento
                  ? new Date().getFullYear() -
                    new Date(jugador.fechaNacimiento).getFullYear()
                  : "N/A"}
              </div>
              <div className="text-gray-600">Años</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-3xl font-bold text-green-600">
                {jugador.idEquipo}
              </div>
              <div className="text-gray-600">ID Equipo</div>
            </div>
          </div>

          {/* Información detallada */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Información Personal
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">Nombre:</span>
                  <span className="text-gray-600">{jugador.nombre}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">País:</span>
                  <span className="text-gray-600">{jugador.pais}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">Posición:</span>
                  <span className="text-gray-600">{jugador.posicion}</span>
                </div>
                {jugador.fechaNacimiento && (
                  <div className="flex justify-between">
                    <span className="font-medium text-gray-700">
                      Nacimiento:
                    </span>
                    <span className="text-gray-600">
                      {new Date(jugador.fechaNacimiento).toLocaleDateString()}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Información del Equipo
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">ID Jugador:</span>
                  <span className="text-gray-600">{jugador.idJugador}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">ID Equipo:</span>
                  <span className="text-gray-600">{jugador.idEquipo}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">Posición:</span>
                  <span className="text-gray-600">{jugador.posicion}</span>
                </div>
              </div>
            </div>
          </div>
          {/* Descripción opcional */}
          {jugador.descripcion && (
            <div className="bg-gray-50 p-6 rounded-lg mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Perfil del Jugador
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {jugador.descripcion}
              </p>
            </div>
          )}

          {/* Botones de navegación */}
          <div className="flex space-x-4">
            <button
              onClick={() => window.history.back()}
              className="bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition-colors cursor-pointer"
            >
              ← Volver
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JugadorDetalle;
