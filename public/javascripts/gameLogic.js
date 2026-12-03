function playToIndex(play) {
  switch(play) {
    case "Rock": return 0;
    case "Paper": return 1;
    case "Scissors": return 2;
    case "Lizard": return 3;
    case "Spock": return 4;
  }
}
// this matrix builds a win graph for the player, and the opponent
// 0 = Rock, 1 = Paper, 2 = Scissors, 3 = Lizard, 4 = Spock
const RPSLSGraphMatrix = [
  [ 0, 0, 1, 1, 0],
  [ 1, 0, 0, 0, 1],
  [ 0, 1, 0, 1, 0],
  [ 0, 1, 0, 0, 1],
  [ 1, 0, 1, 0, 0]
]

// The above more clearly demonstrates a graph matrix, so I left it in code, even though
// the below is functionally identical. The below is just easier to code, understand, and use.
// The addition of negative values also reduces the need to check winner from both sides, and
// a third else condition for a tie.

const RPSLSMap = {
  'Rock': {'Rock': 0, 'Paper': -1, 'Scissors': 1, 'Lizard': 1, 'Spock': -1},
  'Paper': {'Rock': 1, 'Paper': 0, 'Scissors': -1, 'Lizard': -1, 'Spock': 1},
  'Scissors': {'Rock': -1, 'Paper': 1, 'Scissors': 0, 'Lizard': 1, 'Spock': -1},
  'Lizard': {'Rock': -1, 'Paper': 1, 'Scissors': -1, 'Lizard': 0, 'Spock': 1},
  'Spock': {'Rock': 1, 'Paper': -1, 'Scissors': 1, 'Lizard': -1, 'Spock': 0},
}

function determineWinner(playerMoveString, opponentMoveString){
  return RPSLSMap[playerMoveString][opponentMoveString];
}
function resultMessage(resultInt){
  if(resultInt === 1){
    return "Player Wins!"
  } else if(resultInt === -1){
    return "Opponent Wins!"
  }
  return "Tie Game!"
}





module.exports = {determineWinner, resultMessage, RPSLSMap};