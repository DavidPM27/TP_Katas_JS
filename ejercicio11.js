const mixedElements = [6, 1, "Rayo", 1, "vallecano", "10", "upgrade", 8, "hub"];
function averageWord(param) {
  let wordLength = 0;
  param.forEach((element) => {
    if (typeof element === "number") {
      wordLength += element;
    } else if (typeof element === "string") {
      wordLength += element.length;
    }
  });

  return wordLength;
}

console.log(averageWord(mixedElements));
