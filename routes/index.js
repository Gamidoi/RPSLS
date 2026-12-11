const express = require('express');
const {determineWinner, resultMessage} = require("../public/javascripts/gameLogic");
const {hashAlgo} = require("../public/javascripts/HashAlgo");
const Opponent = require("../public/javascripts/opponent");
const Spock = require("../public/javascripts/Spock");
const BasicBill = require("../public/javascripts/BasicBill");
const AverageJoe = require("../public/javascripts/AverageJoe");
const router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  let rounds= []
  res.render('index', {
    title: 'Rock Paper Scissors Lizard Spock',
    results: '',
    rounds: rounds,
  });
});
router.post('/', function(req, res, next) {
  let playCount = req.body.playCount;
  let playerMoves = JSON.parse(req.body.plays);
  const opponent = determineOpponent(req.body.opponent, playCount);
  let opponentMoves = opponent.getPlays();
  let playerScore = 0
  let rounds= []
  // round = {player: 'move', opponent: 'move', result: 'winner'}
  for (let i = 0; i < playCount; i++) {
    let playerMove = playerMoves.shift();
    let opponentMove = opponentMoves.shift();
    let resultKey =  determineWinner(hashAlgo(playerMove), opponentMove)
    playerScore += resultKey;
    playerMove = playerMove + "' became '" + hashAlgo(playerMove);
    rounds.push({
      player: playerMove,
      opponent: opponentMove,
      result: resultMessage(resultKey),
      count: (i + 1)
    });

  }
  res.render('index', {
    title: 'Rock Paper Scissors Lizard Spock',
    results: gameResult(playerScore),
    rounds: rounds
  });
})
function gameResult(score) {
  if (score < 0) {return 'You lost the game. Better luck next time!'}
  if (score > 0) {return 'You won the game! Hooray!'}
  else return 'The game is tied. Try again!'
}
function determineOpponent(opponentName, totalPlays) {
  switch (opponentName) {
    case 'Spock':
      return new Spock('Spock', totalPlays);
    case 'BasicBill':
      return new BasicBill('Paper', totalPlays);
    case 'AverageJoe':
      return new AverageJoe('Scissors', totalPlays);
    default:
      return new Opponent('Rock', totalPlays);
  }
}

module.exports = router;
