const express = require('express');
const router = express.Router();
const teamController = require('../controllers/teamController');

// Rutas para Equipos
router.get('/teams', teamController.getAllTeams);
router.get('/teams/:id', teamController.getTeamById);
router.post('/teams', teamController.createTeam);

// Rutas para Confederaciones
router.get('/confederations', teamController.getConfederations);

module.exports = router;