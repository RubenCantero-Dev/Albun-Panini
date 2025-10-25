const db = require('../data/database');

const playerController = {
  getAllPlayers: (req, res) => {
    try {
      const players = db.getAllPlayers();
      res.json({
        success: true,
        count: players.length,
        data: players
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener los jugadores',
        error: error.message
      });
    }
  },

  getPlayerById: (req, res) => {
    try {
      const player = db.getPlayerById(req.params.id);
      
      if (!player) {
        return res.status(404).json({
          success: false,
          message: 'Jugador no encontrado'
        });
      }

      res.json({
        success: true,
        data: player
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener el jugador',
        error: error.message
      });
    }
  },

  getPlayersByTeam: (req, res) => {
    try {
      const players = db.getPlayersByTeam(req.params.teamId);
      res.json({
        success: true,
        count: players.length,
        data: players
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener los jugadores del equipo',
        error: error.message
      });
    }
  },

  createPlayer: (req, res) => {
    try {
      const { name, age, teamId, imageUrl, dribbling, speed, regate, shooting, defense, passing } = req.body;

      if (!name || !age || !teamId) {
        return res.status(400).json({
          success: false,
          message: 'Faltan campos obligatorios: name, age, teamId'
        });
      }

      const newPlayer = db.createPlayer({
        name,
        age: parseInt(age),
        teamId,
        imageUrl: imageUrl || 'https://ejemplo.com/jugadores/default.jpg',
        dribbling: dribbling || 50,
        speed: speed || 50,
        regate: regate || 50,
        shooting: shooting || 50,
        defense: defense || 50,
        passing: passing || 50
      });

      res.status(201).json({
        success: true,
        message: 'Jugador creado exitosamente',
        data: newPlayer
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al crear el jugador',
        error: error.message
      });
    }
  }
};

module.exports = playerController;