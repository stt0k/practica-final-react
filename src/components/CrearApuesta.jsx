import React, { useRef } from "react";
import Global from "./Global";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const CrearApuesta = () => {
  const url = Global.apiApuestas;
  const navigate = useNavigate();
  const cajaUser = useRef();
  const cajaRes1 = useRef();
  const cajaRes2 = useRef();
  const cajaFecha = useRef();

  const insertApuesta = (e) => {
    e.preventDefault();
    const fecha = new Date(cajaFecha.current.value).toLocaleDateString("es-ES");
    let request = "api/Apuestas";
    let apuesta = {
      idApuesta: 0,
      usuario: cajaUser.current.value,
      resultado: cajaRes1.current.value + "-" + cajaRes2.current.value,
      fecha: fecha,
    };
    axios.post(url + request, apuesta).then(() => {
      navigate("/apuestas");
    });
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md mx-auto">
          <div className="flex flex-col items-center space-y-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Nueva apuesta
            </h1>
            <form className="flex flex-col items-center w-full space-y-4">
              <div className="w-full space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Usuario:
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    ref={cajaUser}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Real Madrid:
                  </label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    min={0}
                    ref={cajaRes1}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    FC Barcelona:
                  </label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    min={0}
                    ref={cajaRes2}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Fecha:
                  </label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    ref={cajaFecha}
                  />
                </div>
              </div>
              <button
                className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200 shadow-md mt-4"
                onClick={insertApuesta}
              >
                Nueva Apuesta
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CrearApuesta;
