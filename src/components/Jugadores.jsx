import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { equiposService } from "../services/apiService";

const Jugadores = () => {
  const { equipoId } = useParams();
  const navigate = useNavigate();
  const [jugadores, setJugadores] = useState([]);
  const [equipo, setEquipo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Obtener información del equipo
        const equipos = await equiposService.getEquipos();

        let equipoEncontrado = equipos.find(
          (eq) => eq.idEquipo === parseInt(equipoId)
        );
        if (!equipoEncontrado) {
          const equipoIndex = parseInt(equipoId) - 1;
          equipoEncontrado = equipos[equipoIndex];
        }

        if (equipoEncontrado) {
          setEquipo(equipoEncontrado);
        }

        // Obtener jugadores reales de la API
        try {
          // Primero intentar obtener con el equipoId de la URL
          let jugadoresData;

          // Si encontramos el equipo, usar su idEquipo real
          if (equipoEncontrado && equipoEncontrado.idEquipo) {
            jugadoresData = await equiposService.getJugadores(
              equipoEncontrado.idEquipo
            );
          } else {
            // Fallback: usar el equipoId de la URL
            jugadoresData = await equiposService.getJugadores(equipoId);
          }

          setJugadores(jugadoresData);
        } catch (error) {
          console.error("Error cargando jugadores:", error);
          // Si no hay jugadores en la API, usar array vacío
          setJugadores([]);
        }
      } catch (error) {
        console.error("Error cargando datos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [equipoId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-500">Cargando jugadores...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-16 h-16 rounded-full flex items-center justify-center bg-white shadow-lg">
              {equipo?.imagen ? (
                <img
                  src={equipo.imagen}
                  alt={equipo.nombre}
                  className="w-12 h-12 object-contain"
                />
              ) : null}
              <span
                className={`font-bold text-xl ${
                  equipo?.idEquipo === 1 ? "text-blue-800" : "text-purple-800"
                } ${equipo?.imagen ? "hidden" : ""}`}
              >
                {equipo?.idEquipo === 1 ? "FCB" : "RM"}
              </span>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Jugadores de {equipo?.nombre}
              </h1>
              <p className="text-gray-600">Plantilla actual del equipo</p>
            </div>
          </div>

          <button
            onClick={() => navigate(`/equipo/${equipoId}`)}
            className="inline-flex items-center bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors cursor-pointer"
          >
            ← Volver al Equipo
          </button>
        </div>

        {/* Lista de jugadores */}
        {jugadores.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <p className="text-gray-500 text-lg">
              No hay jugadores disponibles para este equipo.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jugadores.map((jugador) => (
              <div
                key={jugador.idJugador}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center bg-gray-100 overflow-hidden">
                      {jugador.imagen ? (
                        <img
                          src={jugador.imagen}
                          alt={jugador.nombre}
                          className="w-full h-full object-cover"
                        />
                      ) : null}
                      <div
                        className={`w-full h-full rounded-full flex items-center justify-center font-bold text-white ${
                          equipo?.idEquipo === 1
                            ? "bg-red-600"
                            : "bg-purple-600"
                        } ${jugador.imagen ? "hidden" : ""}`}
                      >
                        <span className="text-sm">
                          {jugador.nombre.charAt(0)}
                        </span>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {jugador.nombre}
                      </h3>
                      <p className="text-gray-600">{jugador.posicion}</p>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    {jugador.fechaNacimiento && (
                      <p className="text-sm text-gray-700">
                        <strong>Nacimiento:</strong>{" "}
                        {new Date(jugador.fechaNacimiento).toLocaleDateString()}
                      </p>
                    )}
                    {jugador.pais && (
                      <p className="text-sm text-gray-700">
                        <strong>País:</strong> {jugador.pais}
                      </p>
                    )}
                    <p className="text-sm text-gray-700">
                      <strong>Posición:</strong> {jugador.posicion}
                    </p>
                  </div>

                  <button
                    onClick={() => navigate(`/jugador/${jugador.idJugador}`)}
                    className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-center cursor-pointer"
                  >
                    Ver Detalles
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Jugadores;
