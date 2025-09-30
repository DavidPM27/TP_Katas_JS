const fruits = ["Strawberry", "Banana", "Orange", "Apple"];
const foodSchedule = [
  { name: "Heura", isVegan: true },
  { name: "Salmon", isVegan: false },
  { name: "Tofu", isVegan: true },
  { name: "Burger", isVegan: false },
  { name: "Rice", isVegan: true },
  { name: "Pasta", isVegan: true },
];

let j = 0;
for (let index = 0; index < foodSchedule.length; index++) {
  const food = foodSchedule[index];
  if (!food.isVegan) {
    foodSchedule[index].name = fruits[j];
    foodSchedule[index].isVegan = true;
    j++;
  }
}

console.log(foodSchedule);
