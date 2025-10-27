import axios from "axios";

const API_BASE_URL = "https://apiapuestas.azurewebsites.net/api";

// Crear instancia de axios con configuración base
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Servicio para manejar equipos
export const equiposService = {
  // Obtener equipos
  getEquipos: async () => {
    try {
      const response = await api.get("/Equipos");
      return response.data;
    } catch (error) {
      console.error("Error al obtener equipos:", error);
      throw error;
    }
  },

  // Obtener jugadores de un equipo
  getJugadores: async (equipoId) => {
    try {
      const response = await api.get(`/Jugadores/JugadoresEquipos/${equipoId}`);
      return response.data;
    } catch (error) {
      console.error("Error al obtener jugadores:", error);
      throw error;
    }
  },

  // Obtener detalles de un jugador
  getJugadorDetalles: async (jugadorId) => {
    try {
      const response = await api.get(`/Jugadores/${jugadorId}`);
      return response.data;
    } catch (error) {
      console.error("Error al obtener detalles del jugador:", error);
      throw error;
    }
  },
};

// Servicio para manejar apuestas
export const apuestasService = {
  // Obtener todas las apuestas
  getApuestas: async () => {
    try {
      const response = await api.get("/Apuestas");
      return response.data;
    } catch (error) {
      console.error("Error al obtener apuestas:", error);
      throw error;
    }
  },

  // Crear nueva apuesta
  createApuesta: async (apuesta) => {
    try {
      const response = await api.post("/Apuestas", apuesta);
      return response.data;
    } catch (error) {
      console.error("Error al crear apuesta:", error);
      throw error;
    }
  },

  // Eliminar apuesta por ID
  deleteApuesta: async (id) => {
    try {
      const response = await api.delete(`/Apuestas/${id}`);
      return response.data;
    } catch (error) {
      console.error("Error al eliminar apuesta:", error);
      throw error;
    }
  },
};

export default api;
