import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { equiposService } from "../../services/apiService";
import championsLogo from "../../assets/champions.png";

const Header = () => {
  const navigate = useNavigate();
  const [equipos, setEquipos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEquipos = async () => {
      try {
        const data = await equiposService.getEquipos();
        setEquipos(data);
      } catch (error) {
        console.error("Error cargando equipos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEquipos();
  }, []);

  return (
    <header className="bg-blue-900 text-white shadow-lg">
      <div className="container mx-auto px-4 flex items-center space-x-8">
        {/* Logo y título */}
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center space-x-2">
            <div className="w-15 h-15 flex items-center justify-center">
              <img
                src={championsLogo}
                alt="Champions League"
                className="w-15 h-15 object-contain"
              />
            </div>
            <h1 className="text-xl font-bold">Champions</h1>
          </div>
        </div>

        {/* Navegación */}
        <nav>
          <div className="flex items-center space-x-4 py-3">
            <button
              onClick={() => navigate("/")}
              className="hover:text-blue-200 transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              onClick={() => navigate("/apuestas")}
              className="hover:text-blue-200 transition-colors cursor-pointer"
            >
              Apuestas
            </button>

            {/* Dropdown de Equipos */}
            <div className="relative group">
              <button className="flex items-center space-x-1 hover:text-blue-200 transition-colors">
                <span>Equipos</span>
                <svg
                  className="w-4 h-4 transform group-hover:rotate-180 transition-transform"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>

              {/* Dropdown Menu */}
              <div className="absolute left-0 top-full mt-1 w-56 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                {loading ? (
                  <div className="p-4 text-gray-500 text-center">
                    Cargando equipos...
                  </div>
                ) : (
                  <div className="py-2">
                    {equipos.map((equipo, index) => (
                      <div
                        key={equipo.idEquipo || index}
                        onClick={() =>
                          navigate(`/equipo/${equipo.idEquipo || index + 1}`)
                        }
                        className="flex items-center space-x-3 px-4 py-3 hover:bg-gray-100 cursor-pointer"
                      >
                        <div className="w-8 h-8 rounded-full flex items-center justify-center bg-gray-100">
                          {equipo.imagen ? (
                            <img
                              src={equipo.imagen}
                              alt={equipo.nombre}
                              className="w-6 h-6 object-contain"
                              onError={(e) => {
                                e.target.style.display = "none";
                                e.target.nextSibling.style.display = "block";
                              }}
                            />
                          ) : null}
                          <span
                            className={`text-xs font-bold ${
                              index === 0 ? "text-blue-800" : "text-purple-800"
                            } ${equipo.imagen ? "hidden" : ""}`}
                          >
                            {index === 0 ? "FCB" : "RM"}
                          </span>
                        </div>
                        <div className="text-gray-800 font-medium">
                          {equipo.nombre}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
