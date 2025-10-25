require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api', require('./src/routes/teamRoutes'));
app.use('/api', require('./src/routes/playerRoutes'));

// Ruta de bienvenida
app.get('/', (req, res) => {
  res.json({
    message: '⚽ Bienvenido al Álbum Panini Digital Mundial 2026',
    version: '1.0.0',
    endpoints: {
      equipos: {
        'GET /api/teams': 'Obtener todos los equipos',
        'GET /api/teams/:id': 'Obtener un equipo específico con sus jugadores',
        'POST /api/teams': 'Crear nuevo equipo'
      },
      jugadores: {
        'GET /api/players': 'Obtener todos los jugadores',
        'GET /api/players/:id': 'Obtener un jugador específico',
        'GET /api/players/team/:teamId': 'Obtener jugadores de un equipo',
        'POST /api/players': 'Crear nuevo jugador'
      },
      datos: {
        'GET /api/confederations': 'Obtener confederaciones'
      }
    }
  });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Ruta no encontrada'
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor Panini Digital corriendo en puerto ${PORT}`);
  console.log(`URL: http://localhost:${PORT}`);
  console.log(`Mundial 2026 - ¡Listo para coleccionar!`);
});