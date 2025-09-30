const avengers = [
  "Hulk",
  "Thor",
  "IronMan",
  "Captain A.",
  "Spiderman",
  "Captain M.",
];
function findLongestWord(param) {
  let longestWord = "";
  param.forEach((element) => {
    if (element.length > longestWord.length) {
      longestWord = element;
    }
  });

  return longestWord;
}

console.log(findLongestWord(avengers));
