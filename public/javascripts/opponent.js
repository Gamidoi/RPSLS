class Opponent {
  firstPlay;
  currentPlay;
  totalPlays;
  name;

  constructor(first, plays){
    this.firstPlay = this.currentPlay = first;
    this.totalPlays = plays;
    this.name = "Rocky";
  }

  getPlays() {
    let plays = [];
    for (let i = 0; i < this.totalPlays; i++) {
      plays.push("Rock")
    }
    return plays;
  }
}
module.exports = Opponent;
