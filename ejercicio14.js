const counterWords = [
  "code",
  "repeat",
  "eat",
  "sleep",
  "code",
  "enjoy",
  "sleep",
  "code",
  "enjoy",
  "upgrade",
  "code",
];
function repeatCounter(param) {
  let words = {};
  param.forEach((element) => {
    if (words[element]) {
      words[element] += 1;
    } else {
      words[element] = 1;
    }
  });

  return words;
}

console.log(repeatCounter(counterWords));
