const db = require('../data/database');

const teamController = {
  getAllTeams: (req, res) => {
    try {
      const teams = db.getAllTeams();
      res.json({
        success: true,
        count: teams.length,
        data: teams
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener los equipos',
        error: error.message
      });
    }
  },

  getTeamById: (req, res) => {
    try {
      const team = db.getTeamById(req.params.id);
      
      if (!team) {
        return res.status(404).json({
          success: false,
          message: 'Equipo no encontrado'
        });
      }

      res.json({
        success: true,
        data: team
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener el equipo',
        error: error.message
      });
    }
  },

  createTeam: (req, res) => {
    try {
      const { country, confederationId, worldCups, shieldUrl, group } = req.body;

      if (!country || !confederationId || worldCups === undefined) {
        return res.status(400).json({
          success: false,
          message: 'Faltan campos obligatorios: country, confederationId, worldCups'
        });
      }

      const newTeam = db.createTeam({
        country,
        confederationId: parseInt(confederationId),
        worldCups: parseInt(worldCups),
        shieldUrl: shieldUrl || 'https://ejemplo.com/escudos/default.jpg',
        group: group || 'A'
      });

      res.status(201).json({
        success: true,
        message: 'Equipo creado exitosamente',
        data: newTeam
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al crear el equipo',
        error: error.message
      });
    }
  },

  getConfederations: (req, res) => {
    try {
      const confederations = db.getAllConfederations();
      res.json({
        success: true,
        data: confederations
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener las confederaciones',
        error: error.message
      });
    }
  }
};

module.exports = teamController;