import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Home from "./components/Home";
import EquipoDetalle from "./components/EquipoDetalle";
import Jugadores from "./components/Jugadores";
import JugadorDetalle from "./components/JugadorDetalle";
import Apuestas from "./components/Apuestas";
import NuevaApuesta from "./components/NuevaApuesta";

function App() {
  return (
    <Router>
      <div>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/equipo/:equipoId" element={<EquipoDetalle />} />
          <Route path="/equipo/:equipoId/jugadores" element={<Jugadores />} />
          <Route path="/jugador/:jugadorId" element={<JugadorDetalle />} />
          <Route path="/apuestas" element={<Apuestas />} />
          <Route path="/nueva-apuesta" element={<NuevaApuesta />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
