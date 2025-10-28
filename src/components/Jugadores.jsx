import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Global from "./Global";
import axios from "axios";

const Jugadores = () => {
  let navigate = useNavigate();
  const [jugadores, setJugadores] = useState([]);
  const url = Global.apiApuestas;
  let idEquipo = location.pathname.substring(8, 9);

  const loadJugadores = () => {
    let request = "api/Jugadores/JugadoresEquipos/" + idEquipo;
    axios.get(url + request).then((response) => {
      console.log(response.data);
      setJugadores(response.data);
    });
  };

  useEffect(() => {
    loadJugadores();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-6xl mx-auto">
          <div className="flex flex-col items-center">
            <button
              className="mb-6 bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200 shadow-md"
              onClick={() => navigate(-1)}
            >
              Volver
            </button>

            <div className="w-full overflow-x-auto">
              <table className="w-full bg-blue-50 rounded-lg overflow-hidden shadow-sm">
                <thead>
                  <tr className="bg-blue-600 text-white">
                    <th className="py-4 px-6 text-center font-bold text-lg">
                      NOMBRE
                    </th>
                    <th className="py-4 px-6 text-center font-bold text-lg">
                      IMAGEN
                    </th>
                    <th className="py-4 px-6 text-center font-bold text-lg">
                      DETALLES
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {jugadores.map((jug, index) => {
                    return (
                      <tr
                        key={index}
                        className="h-44 border-b border-blue-200 hover:bg-blue-100 transition-colors duration-200"
                      >
                        <td className="align-middle text-center py-4 px-6 font-medium text-gray-800">
                          {jug.nombre}
                        </td>
                        <td className="align-middle text-center py-4 px-6">
                          <div className="flex justify-center items-center">
                            <img
                              src={jug.imagen}
                              alt="ImgJugador"
                              className="w-36 h-36 object-cover rounded-lg shadow-md"
                            />
                          </div>
                        </td>
                        <td className="align-middle text-center py-4 px-6">
                          <button
                            className="bg-red-500 hover:bg-red-600 border border-red-500 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 shadow-md"
                            onClick={() =>
                              navigate(
                                `/equipo/${idEquipo}/jugadores/${jug.idJugador}`
                              )
                            }
                          >
                            Detalles
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Jugadores;
