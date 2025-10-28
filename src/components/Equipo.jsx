import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Global from "../components/Global";
import axios from "axios";
import { useState } from "react";

const Equipo = (props) => {
  const navigate = useNavigate();
  const [equipo, setEquipo] = useState(null);
  const url = Global.apiApuestas;

  const getInfoEquipo = () => {
    let id = parseInt(props.idequipo);
    let request = "api/Equipos/" + id;
    axios.get(url + request)
    .then((response) => {
        setEquipo(response.data);
    });
  };

  useEffect(() => {
    getInfoEquipo();
  }, [props.idequipo]);

  return (
  <div>
    {equipo ? (
      <div className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-4">{equipo.nombre}</h2>
        <img src={equipo.imagen} alt={equipo.nombre} className="w-48 h-48 mb-4"/>
        <h1 className="text-2xl">Champions: {equipo.champions}</h1>
        <p className="mt-4">{equipo.descripcion}</p>
        <div className="mt-6">
        <button
            onClick={() => navigate(`/equipo/${props.idequipo}/jugadores`)}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 mr-4"
        >Jugadores</button>
          <button
            onClick={() => navigate(-1)}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >Volver</button>
        </div>
      </div>
    ) : (
      <div className="container mx-auto px-4 py-8">
        <p>Cargando información del equipo...</p>
      </div>
    )}
  </div>
);
};

export default Equipo;
