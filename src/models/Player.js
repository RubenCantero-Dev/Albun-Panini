const { v4: uuidv4 } = require('uuid');

class Player {
  constructor(name, age, teamId, imageUrl, dribbling, speed, regate, shooting, defense, passing) {
    this.id = uuidv4();
    this.name = name;
    this.age = age;
    this.teamId = teamId;
    this.imageUrl = imageUrl;
    this.dribbling = dribbling;
    this.speed = speed;
    this.regate = regate;
    this.shooting = shooting;
    this.defense = defense;
    this.passing = passing;
    this.overall = Math.round((dribbling + speed + regate + shooting + defense + passing) / 6);
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }
}

let players = [
  // Argentina
  new Player('Lionel Messi', 36, null, 'https://ejemplo.com/jugadores/messi.jpg', 95, 85, 90, 92, 40, 90),
  new Player('Julián Álvarez', 23, null, 'https://ejemplo.com/jugadores/alvarez.jpg', 85, 88, 82, 86, 45, 80),
  new Player('Emiliano Martínez', 31, null, 'https://ejemplo.com/jugadores/martinez.jpg', 30, 50, 20, 10, 88, 60),
  
  // Brasil
  new Player('Neymar Jr', 31, null, 'https://ejemplo.com/jugadores/neymar.jpg', 94, 88, 96, 85, 35, 86),
  new Player('Vinícius Jr', 23, null, 'https://ejemplo.com/jugadores/vinicius.jpg', 90, 95, 92, 84, 40, 78),
  new Player('Alisson Becker', 31, null, 'https://ejemplo.com/jugadores/alisson.jpg', 35, 55, 25, 15, 90, 65),
  
  // Francia
  new Player('Kylian Mbappé', 25, null, 'https://ejemplo.com/jugadores/mbappe.jpg', 92, 98, 90, 91, 40, 80),
  new Player('Antoine Griezmann', 32, null, 'https://ejemplo.com/jugadores/griezmann.jpg', 88, 82, 85, 86, 65, 88),
  new Player('Olivier Giroud', 37, null, 'https://ejemplo.com/jugadores/giroud.jpg', 75, 65, 70, 87, 45, 72),
  
  // Alemania
  new Player('İlkay Gündoğan', 33, null, 'https://ejemplo.com/jugadores/gundogan.jpg', 85, 75, 82, 80, 75, 88),
  new Player('Joshua Kimmich', 29, null, 'https://ejemplo.com/jugadores/kimmich.jpg', 86, 78, 80, 76, 85, 90),
  new Player('Manuel Neuer', 37, null, 'https://ejemplo.com/jugadores/neuer.jpg', 50, 60, 30, 20, 92, 85)
];

module.exports = { Player, players };