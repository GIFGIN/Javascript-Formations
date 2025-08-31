//Arrays of objects

const fruits = [{name: "apple" , color: 'red', calories: 95},
                {name: "tomate" , color: 'black', calories: 45},
                {name: "baname" , color: 'white', calories: 24},
                {name: "ananas" , color: 'blue', calories: 56},
                {name: "citron" , color: 'yellow', calories: 85}];

// -------- forEach()---------
/*
fruits.forEach(fruit => console.log(fruit.calories));
*/
// ------- map() -----------
/*
const fruitName = fruits.map(fruit => fruit.name);
const fruitColor = fruits.map(fruit => fruit.color);
console.log(fruitName);
console.log(fruitColor);
*/

//-------- filter() ---------
/*
const yellowFruits = fruits.filter(fruit => fruit.color === 'yellow' );
const lowCalFruits = fruits.filter(fruit => fruit.calories < 100);
console.log(yellowFruits);
console.log(lowCalFruits);
*/

//------- reduce() ---------

const maxFruit = fruits.reduce( (max, fruit) => 
                                fruit.calories > max.calories ?
                                fruit : max );

console.log(maxFruit);


