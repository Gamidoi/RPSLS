const Opponent = require("./opponent");
const {RPSLSMap} = require("./gameLogic");

class Spock extends Opponent {
  constructor(first, plays){
    super(first, plays);
    this.name = 'Spock';
  }
  getPlays() {
    let plays = [this.firstPlay];
    for (let i = 1; i < this.totalPlays; i++) {
      this.currentPlay = this.nextPlay(this.currentPlay);
      plays.push(this.currentPlay)
    }
    return plays;
  }

  nextPlay(currentPlay){
    let firstRoundChoices = [];
    let choices = RPSLSMap[currentPlay];
    Object.entries(choices).forEach(([key, value]) => {
      if (value > 0){
        firstRoundChoices.push(key);
      }
    })
    let finalChoices = [];
    let randomNum = Math.floor(Math.random() * 2);
    choices = RPSLSMap[firstRoundChoices[randomNum]];
    Object.entries(choices).forEach(([key, value]) => {
      if (value > 0){
        finalChoices.push(key);
      }
    })
    randomNum = Math.floor(Math.random() * 2);
    return finalChoices[randomNum];
  }
}

module.exports = Spock;
