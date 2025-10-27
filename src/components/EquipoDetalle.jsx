import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { equiposService } from "../services/apiService";

const EquipoDetalle = () => {
  const { equipoId } = useParams();
  const navigate = useNavigate();
  const [equipo, setEquipo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEquipo = async () => {
      try {
        const equipos = await equiposService.getEquipos();
        // Buscar el equipo por ID o por índice
        let equipoEncontrado = equipos.find(
          (eq) => eq.idEquipo === parseInt(equipoId)
        );
        if (!equipoEncontrado) {
          const equipoIndex = parseInt(equipoId) - 1;
          equipoEncontrado = equipos[equipoIndex];
        }

        if (equipoEncontrado) {
          setEquipo({ ...equipoEncontrado, id: equipoId });
        }
      } catch (error) {
        console.error("Error cargando equipo:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEquipo();
  }, [equipoId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-500">Cargando equipo...</p>
        </div>
      </div>
    );
  }

  if (!equipo) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Equipo no encontrado
          </h2>
          <button
            onClick={() => navigate("/")}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
          >
            Volver a Home
          </button>
        </div>
      </div>
    );
  }

  const isBarcelona = parseInt(equipoId) === 1;

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header del equipo */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          {/* Imagen del equipo centrada */}
          <div className="text-center mb-8">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full flex items-center justify-center bg-white shadow-xl">
              {equipo.imagen ? (
                <img
                  src={equipo.imagen}
                  alt={equipo.nombre}
                  className="w-28 h-28 object-contain"
                />
              ) : null}
              <span
                className={`font-bold text-4xl ${
                  isBarcelona ? "text-blue-800" : "text-purple-800"
                } ${equipo.imagen ? "hidden" : ""}`}
              >
                {isBarcelona ? "FCB" : "RM"}
              </span>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-3">
              {equipo.nombre}
            </h1>
            <p className="text-xl text-gray-600">{equipo.descripcion}</p>
          </div>

          {/* Información detallada */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Historia del Club
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {isBarcelona
                  ? "El FC Barcelona es uno de los clubes más exitosos y reconocidos del mundo. Fundado en 1899, ha ganado numerosos títulos nacionales e internacionales, incluyendo múltiples Champions League y títulos de La Liga."
                  : "El Real Madrid Club de Fútbol es el club más exitoso de la historia del fútbol. Fundado en 1902, es conocido por ser el rey de Europa con más Champions League que cualquier otro equipo del mundo."}
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Títulos Destacados
              </h3>
              <ul className="space-y-2 text-gray-700">
                {equipo.champions && (
                  <li>• Champions League: {equipo.champions} títulos</li>
                )}
                {equipo.finalista && (
                  <li>• Finalista: {equipo.finalista} veces</li>
                )}
                {isBarcelona ? (
                  <>
                    <li>• La Liga: 27 títulos</li>
                    <li>• Copa del Rey: 31 títulos</li>
                    <li>• Mundial de Clubes: 3 títulos</li>
                  </>
                ) : (
                  <>
                    <li>• La Liga: 36 títulos</li>
                    <li>• Copa del Rey: 20 títulos</li>
                    <li>• Mundial de Clubes: 8 títulos</li>
                  </>
                )}
              </ul>
              {equipo.web && (
                <div className="mt-4">
                  <a
                    href={equipo.web}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    Sitio web oficial
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Estadio */}
          <div className="bg-gray-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Estadio
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-gray-700">
                  <strong>Nombre:</strong>{" "}
                  {isBarcelona ? "Camp Nou" : "Santiago Bernabéu"}
                </p>
                <p className="text-gray-700">
                  <strong>Capacidad:</strong>{" "}
                  {isBarcelona ? "99,354 espectadores" : "81,044 espectadores"}
                </p>
                <p className="text-gray-700">
                  <strong>Inaugurado:</strong> {isBarcelona ? "1957" : "1947"}
                </p>
              </div>
              <div>
                <p className="text-gray-700">
                  <strong>Ubicación:</strong>{" "}
                  {isBarcelona ? "Barcelona, España" : "Madrid, España"}
                </p>
                <p className="text-gray-700">
                  <strong>Apodo:</strong>{" "}
                  {isBarcelona ? "El Templo del Fútbol" : "El Coliseo Blanco"}
                </p>
              </div>
            </div>
          </div>

          {/* Botones de navegación */}
          <div className="flex space-x-4">
            <button
              onClick={() => navigate(`/equipo/${equipoId}/jugadores`)}
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors cursor-pointer"
            >
              Ver Jugadores →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EquipoDetalle;
