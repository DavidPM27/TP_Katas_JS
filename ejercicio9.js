const numbers = [1, 2, 3, 5, 45, 37, 58];

function sumAll(param) {
  let number = 0;
  param.forEach((element) => {
    number = number + element;
  });

  return number;
}

console.log(sumAll(numbers));
