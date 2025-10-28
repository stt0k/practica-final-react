import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Global from "./Global";
import axios from "axios";

const Jugador = (props) => {
  const navigate = useNavigate();
  const url = Global.apiApuestas;
  const [jugador, setJugador] = useState(null);

  const loadJugador = () => {
    let request = "api/Jugadores/" + props.idjugador;
    axios.get(url + request).then((response) => {
      setJugador(response.data);
    });
  };

  useEffect(() => {
    loadJugador();
  });

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-4xl mx-auto text-center">
          {jugador != null && (
            <div className="flex flex-col items-center space-y-6">
              <h1 className="text-xl font-normal text-gray-900">
                {jugador.nombre}
              </h1>
              <hr className="w-full border-gray-300" />
              <img
                src={jugador.imagen}
                alt={jugador.nombre}
                className="w-36 h-36 object-cover rounded-lg shadow-md"
              />
              <h1 className="mt-4 text-lg font-semibold text-gray-800">
                {jugador.posicion}
              </h1>
              <p className="text-gray-600">{jugador.fechaNacimiento}</p>
              <p className="text-gray-600">País: {jugador.pais}</p>
              <button
                className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200 shadow-md"
                onClick={() => navigate(-1)}
              >
                Jugadores
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Jugador;
