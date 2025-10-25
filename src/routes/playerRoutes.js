const express = require('express');
const router = express.Router();
const playerController = require('../controllers/playerController');

// Rutas para Jugadores
router.get('/players', playerController.getAllPlayers);
router.get('/players/:id', playerController.getPlayerById);
router.get('/players/team/:teamId', playerController.getPlayersByTeam);
router.post('/players', playerController.createPlayer);

module.exports = router;