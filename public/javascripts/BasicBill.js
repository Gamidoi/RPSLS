const Opponent = require("./opponent");

class BasicBill extends Opponent {
  constructor(first, plays){
    super(first, plays);
    this.name = 'Basic Bill';
  }
  getPlays() {
    let plays = [];
    for (let i = 0; i < this.totalPlays; i++) {
      plays.push(this.nextPlay())
    }
    return plays;
  }
  nextPlay() {
    const randomNum = Math.floor(Math.random() * 3);
    if (randomNum < 1) {
      return "Rock";
    }
    if (randomNum < 2) {
      return "Paper";
    }
    return "Scissors";
  }
}

module.exports = BasicBill;
