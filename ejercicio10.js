const numbers = [12, 21, 38, 5, 45, 37, 6];
function average(param) {
  let number = 0;
  param.forEach((element) => {
    number = number + element;
  });

  return number / param.length;
}

console.log(average(numbers));
