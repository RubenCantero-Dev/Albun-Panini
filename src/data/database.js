const { teams } = require('../models/Team');
const { players } = require('../models/Player');
const confederations = require('../models/Confederation');

class Database {
  constructor() {
    this.teams = teams;
    this.players = players;
    this.confederations = confederations;
    
    this.assignPlayersToTeams();
  }

  assignPlayersToTeams() {
    const teamIds = this.teams.map(team => team.id);
    
    this.players.forEach((player, index) => {
      const teamIndex = Math.floor(index / 3);
      if (teamIndex < teamIds.length) {
        player.teamId = teamIds[teamIndex];
      }
    });
  }

  getAllTeams() {
    return this.teams.map(team => {
      const confederation = this.confederations.find(c => c.id === team.confederationId);
      const teamPlayers = this.players.filter(p => p.teamId === team.id);
      
      return {
        ...team,
        confederation: confederation ? confederation.name : 'Desconocida',
        confederationDetails: confederation,
        playerCount: teamPlayers.length
      };
    });
  }

  getTeamById(id) {
    const team = this.teams.find(t => t.id === id);
    if (!team) return null;

    const confederation = this.confederations.find(c => c.id === team.confederationId);
    const teamPlayers = this.players.filter(p => p.teamId === team.id);

    return {
      ...team,
      confederation: confederation ? confederation.name : 'Desconocida',
      confederationDetails: confederation,
      players: teamPlayers
    };
  }

  getAllPlayers() {
    return this.players.map(player => {
      const team = this.teams.find(t => t.id === player.teamId);
      return {
        ...player,
        team: team ? team.country : 'Sin equipo',
        teamDetails: team
      };
    });
  }

  getPlayerById(id) {
    const player = this.players.find(p => p.id === id);
    if (!player) return null;

    const team = this.teams.find(t => t.id === player.teamId);
    const confederation = team ? this.confederations.find(c => c.id === team.confederationId) : null;

    return {
      ...player,
      team: team ? team.country : 'Sin equipo',
      teamDetails: team,
      confederation: confederation ? confederation.name : 'Desconocida'
    };
  }

  getPlayersByTeam(teamId) {
    const teamPlayers = this.players.filter(p => p.teamId === teamId);
    const team = this.teams.find(t => t.id === teamId);
    
    return teamPlayers.map(player => ({
      ...player,
      team: team ? team.country : 'Sin equipo',
      teamDetails: team
    }));
  }

  getAllConfederations() {
    return this.confederations;
  }

  createTeam(teamData) {
    const { Team } = require('../models/Team');
    const newTeam = new Team(
      teamData.country,
      teamData.confederationId,
      teamData.worldCups,
      teamData.shieldUrl,
      teamData.group
    );
    
    this.teams.push(newTeam);
    return newTeam;
  }

  createPlayer(playerData) {
    const { Player } = require('../models/Player');
    const newPlayer = new Player(
      playerData.name,
      playerData.age,
      playerData.teamId,
      playerData.imageUrl,
      playerData.dribbling,
      playerData.speed,
      playerData.regate,
      playerData.shooting,
      playerData.defense,
      playerData.passing
    );
    
    this.players.push(newPlayer);
    return newPlayer;
  }
}

module.exports = new Database();