const validSelections = [
  'Rock',
  'Paper',
  'Lizard',
  'Scissors',
  'Spock'
]

function hashAlgo(inputString) {
  let lowerCase = inputString.toLowerCase().trim();
  let length = lowerCase.length;
  if (lowerCase.at(length-1) === 's' && length >= 2) {
    lowerCase = lowerCase.substring(0, length - 1);
  }
  let hashedString = lowerCase.length;
  for (let i = 0; i < lowerCase.length; i++) {
    hashedString += lowerCase.charCodeAt(i);
  }
  if (lowerCase.length > 1 && lowerCase.at(1) === 'c') {
    hashedString += 2;
  }
  hashedString = hashedString % validSelections.length;
  return validSelections[hashedString];
}

module.exports = {hashAlgo};