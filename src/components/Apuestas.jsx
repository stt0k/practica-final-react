import React, { useEffect, useState } from "react";
import Global from "./Global";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Apuestas = () => {
  const url = Global.apiApuestas;
  const [apuestas, setApuestas] = useState([]);
  const navigate = useNavigate();

  const loadApuestas = () => {
    let request = "api/Apuestas";
    axios.get(url + request).then((response) => {
      setApuestas(response.data);
    });
  };

  useEffect(() => {
    loadApuestas();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-6xl mx-auto">
          <div className="flex flex-col items-center">
            <button
              className="mb-6 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200 shadow-md"
              onClick={() => navigate("/apuestas/crear")}
            >
              Realizar apuesta
            </button>
            {apuestas.length != 0 && (
              <>
                <div className="w-full overflow-x-auto">
                  <table className="w-full bg-blue-50 rounded-lg overflow-hidden shadow-sm text-center">
                    <thead>
                      <tr className="bg-blue-600 text-white">
                        <td className="py-4 px-6 font-bold text-lg">USUARIO</td>
                        <td className="py-4 px-6 font-bold text-lg">
                          RESULTADO
                        </td>
                        <td className="py-4 px-6 font-bold text-lg">FECHA</td>
                      </tr>
                    </thead>
                    <tbody>
                      {apuestas.map((apuesta, index) => {
                        return (
                          <tr
                            key={index}
                            className="border-b border-blue-200 hover:bg-blue-100 transition-colors duration-200"
                          >
                            <td className="py-4 px-6 font-medium text-gray-800">
                              {apuesta.usuario}
                            </td>
                            <td className="py-4 px-6 font-medium text-gray-800">
                              {apuesta.resultado}
                            </td>
                            <td className="py-4 px-6 font-medium text-gray-800">
                              {apuesta.fecha}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Apuestas;
