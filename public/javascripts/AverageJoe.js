const Opponent = require("./opponent");

class AverageJoe extends Opponent {
  constructor(first, plays){
    super(first, plays);
    this.name = 'Average Joe';
  }
  getPlays() {
    let plays = [];
    for (let i = 0; i < this.totalPlays; i++) {
      plays.push(this.nextPlay())
    }
    return plays;
  }
  nextPlay() {
    const randomNum = Math.floor(Math.random() * 5);
    if (randomNum < 1) {
      return "Rock";
    }
    if (randomNum < 2) {
      return "Paper";
    }
    if (randomNum < 3) {
      return "Scissors";
    }
    if (randomNum < 4) {
      return "Lizard";
    }
    return "Spock";
  }
}

module.exports = AverageJoe;