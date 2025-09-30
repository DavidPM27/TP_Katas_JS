function getMaxNumber(numberOne, numberTwo) {
  if (numberOne >= numberTwo) {
    return numberOne;
  }

  return numberTwo;
}

console.log(getMaxNumber(27, 5));
