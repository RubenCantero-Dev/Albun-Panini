const { v4: uuidv4 } = require('uuid');

class Team {
  constructor(country, confederationId, worldCups, shieldUrl, group) {
    this.id = uuidv4();
    this.country = country;
    this.confederationId = confederationId;
    this.worldCups = worldCups;
    this.shieldUrl = shieldUrl;
    this.group = group; 
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }
}

let teams = [
  new Team('Argentina', 2, 3, 'https://ejemplo.com/escudos/argentina.jpg', 'A'),
  new Team('Brasil', 2, 5, 'https://ejemplo.com/escudos/brasil.jpg', 'A'),
  new Team('Francia', 1, 2, 'https://ejemplo.com/escudos/francia.jpg', 'B'),
  new Team('Alemania', 1, 4, 'https://ejemplo.com/escudos/alemania.jpg', 'B'),
  new Team('España', 1, 1, 'https://ejemplo.com/escudos/españa.jpg', 'C'),
  new Team('México', 3, 0, 'https://ejemplo.com/escudos/mexico.jpg', 'C'),
  new Team('Estados Unidos', 3, 0, 'https://ejemplo.com/escudos/usa.jpg', 'D'),
  new Team('Portugal', 1, 0, 'https://ejemplo.com/escudos/portugal.jpg', 'D'),
  new Team('Japón', 5, 0, 'https://ejemplo.com/escudos/japon.jpg', 'E'),
  new Team('Senegal', 4, 0, 'https://ejemplo.com/escudos/senegal.jpg', 'E'),
  new Team('Marruecos', 4, 0, 'https://ejemplo.com/escudos/marruecos.jpg', 'F'),
  new Team('Australia', 6, 0, 'https://ejemplo.com/escudos/australia.jpg', 'F')
];

module.exports = { Team, teams };