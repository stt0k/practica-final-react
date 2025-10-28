import React from "react";
import { BrowserRouter, Routes, Route, useParams } from "react-router-dom";
import Home from "../components/Home";
import Equipo from "../components/Equipo";
import Jugadores from "../components/Jugadores";
import Jugador from "../components/Jugador";
import Apuestas from "../components/Apuestas";
import CrearApuesta from "../components/CrearApuesta";
import Header from "../components/Header/Header";

const Router = () => {
  const DetalleEquipo = () => {
    let { idequipo } = useParams();
    return <Equipo idequipo={idequipo} />;
  };

  const DetalleJugadores = () => {
    let { idequipo } = useParams();
    return <Jugadores idequipo={idequipo} />;
  };

  const DetalleJugador = () => {
    let { idequipo, idjugador } = useParams();
    return <Jugador idequipo={idequipo} idjugador={idjugador} />;
  };

  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/equipo/:idequipo" element={<DetalleEquipo />} />
        <Route
          path="/equipo/:idequipo/jugadores"
          element={<DetalleJugadores />}
        />
        <Route
          path="/equipo/:idequipo/jugadores/:idjugador"
          element={<DetalleJugador />}
        />
        <Route path="/apuestas" element={<Apuestas />} />
        <Route path="/apuestas/crear" element={<CrearApuesta />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
