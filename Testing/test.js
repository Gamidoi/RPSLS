const {hashAlgo} = require("../public/javascripts/HashAlgo");
const {determineWinner, resultMessage} = require("../public/javascripts/gameLogic");

test("rock, and variations return 'Rock'", () => {
  expect(hashAlgo("Rock")).toEqual("Rock");
  expect(hashAlgo("Rock")).toEqual("Rock");
  expect(hashAlgo("rocks")).toEqual("Rock");
  expect(hashAlgo("rock")).toEqual("Rock");
})
test("Scissors, and variations return 'Scissors'", () => {
  expect(hashAlgo("Scissors")).toEqual("Scissors");
  expect(hashAlgo("scissors")).toEqual("Scissors");
})
test("Paper, and variations return 'Paper'", () => {
  expect(hashAlgo("Paper")).toEqual("Paper");
  expect(hashAlgo("Papers")).toEqual("Paper");
  expect(hashAlgo("paper")).toEqual("Paper");
  expect(hashAlgo("papers")).toEqual("Paper");
})
test("Lizard, and variations return 'Lizard'", () => {
  expect(hashAlgo("Lizard")).toEqual("Lizard");
  expect(hashAlgo("Lizards")).toEqual("Lizard");
  expect(hashAlgo("lizard")).toEqual("Lizard");
  expect(hashAlgo("lizards")).toEqual("Lizard");
})
test("Spock, and variations return 'Spock'", () => {
  expect(hashAlgo("Spock")).toEqual("Spock");
  expect(hashAlgo("Spocks")).toEqual("Spock");
  expect(hashAlgo("spock")).toEqual("Spock");
  expect(hashAlgo("spocks")).toEqual("Spock");
})

/*
*
const RPSLSMap = {
  'Rock': {'Rock': 0, 'Paper': -1, 'Scissors': 1, 'Lizard': 1, 'Spock': -1},
  'Paper': {'Rock': 1, 'Paper': 0, 'Scissors': -1, 'Lizard': -1, 'Spock': 1},
  'Scissors': {'Rock': -1, 'Paper': 1, 'Scissors': 0, 'Lizard': 1, 'Spock': -1},
  'Lizard': {'Rock': -1, 'Paper': 1, 'Scissors': -1, 'Lizard': 0, 'Spock': 1},
  'Spock': {'Rock': 1, 'Paper': -1, 'Scissors': 1, 'Lizard': -1, 'Spock': 0},
}
*
* */
const rock="Rock";
const paper = "Paper";
const scissors = "Scissors";
const lizard = "Lizard";
const spock = "Spock";
test("Rock, win and lose checks", () => {
  expect(determineWinner(rock, rock)).toEqual(0);
  expect(determineWinner(rock, paper)).toEqual(-1);
  expect(determineWinner(rock, scissors)).toEqual(1);
  expect(determineWinner(rock, lizard)).toEqual(1);
  expect(determineWinner(rock, spock)).toEqual(-1);
});
test("Paper, win and lose checks", () => {
  expect(determineWinner(paper, rock)).toEqual(1);
  expect(determineWinner(paper, paper)).toEqual(0);
  expect(determineWinner(paper, scissors)).toEqual(-1);
  expect(determineWinner(paper, lizard)).toEqual(-1);
  expect(determineWinner(paper, spock)).toEqual(1);
});
test("Paper, win and lose checks", () => {
  expect(determineWinner(scissors, rock)).toEqual(-1);
  expect(determineWinner(scissors, paper)).toEqual(1);
  expect(determineWinner(scissors, scissors)).toEqual(0);
  expect(determineWinner(scissors, lizard)).toEqual(1);
  expect(determineWinner(scissors, spock)).toEqual(-1);
});
test("Paper, win and lose checks", () => {
  expect(determineWinner(lizard, rock)).toEqual(-1);
  expect(determineWinner(lizard, paper)).toEqual(1);
  expect(determineWinner(lizard, scissors)).toEqual(-1);
  expect(determineWinner(lizard, lizard)).toEqual(0);
  expect(determineWinner(lizard, spock)).toEqual(1);
});
test("Paper, win and lose checks", () => {
  expect(determineWinner(spock, rock)).toEqual(1);
  expect(determineWinner(spock, paper)).toEqual(-1);
  expect(determineWinner(spock, scissors)).toEqual(1);
  expect(determineWinner(spock, lizard)).toEqual(-1);
  expect(determineWinner(spock, spock)).toEqual(0);
});



