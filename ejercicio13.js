const nameFinder = [
  "Peter",
  "Steve",
  "Tony",
  "Natasha",
  "Clint",
  "Logan",
  "Xabier",
  "Bruce",
  "Peggy",
  "Jessica",
  "Marc",
];
function finderName(elements, valueToFind) {
  let indexOfElement = false;
  for (let index = 0; index < elements.length; index++) {
    if (elements[index] === valueToFind) {
      indexOfElement = index;
    }
  }

  return indexOfElement;
}

console.log(finderName(nameFinder, "Jessica"));
console.log(finderName(nameFinder, "David"));
