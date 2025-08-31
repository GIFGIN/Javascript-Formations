// function declaration = define a reusable block of code
//                        that performs a specific task
/*
const numbers = [1,2,3,4,5,6];
const squares = numbers.map(function(element){
  return Math.pow(element, 2)
});

const cube = numbers.map(function cube(element){
  return Math.pow(element, 3);
});
const evenNumbs = numbers.filter(function(element){
  return element % 20 === 1;
})
const oddNumbs = numbers.filter(function(element){
  return element % 20 !== 0;
})

const total = numbers.reduce(function(accumulator, element){
  return accumulator + element;
})

console.log(total)
console.log(oddNumbs)
console.log(evenNumbs);
console.log(squares);
console.log(cube);*/

//.pow est souvent utilisé dans la programmation 
// et les calculs mathématiques pour désigner 
// l'opération d'exponentiation, c'est-à-dire 
// élever un nombre à une certaine puissance.




// function expression = a way to define functions
// as values or variables 

// 1. callbacks in asynchronous operations
// 2. Higher-Order Functions
// 3. Closures
// 4. Event Listeners

const hello = function(){
  console.log("Hello");
}

setTimeout(function(){
  console.log("World");
}, 5000);


