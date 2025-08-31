// arrow functions = a concise way to write functions
//                   expressions good for simple functions that you 
//                  use only once(parametres) => some code 

/*const hello = function(){
  console.log("hello");
}*/
/*

const hello = (name, age)=> {
  console.log(`Hello ${name}`)
  console.log(`you are  ${age} years old`)};

hello("eli", 30);*/
/*
setTimeout(()=>console.log("Hello"), 1000);

*/

const numbers = [1,2,3,4,5,6];

const squares = numbers.map((element) => Math.pow(element, 2));
const cubes = numbers.map((element) => Math.pow(element, 3));
const evenNums = numbers.filter((element) => element % 2 === 0);
const odd = numbers.filter((element) => element !== 5);
const total = numbers.reduce((accumulator,element ) => accumulator + element, 0);

console.log(squares);
console.log(cubes);
console.log(evenNums);
console.log(odd);
console.log(total);