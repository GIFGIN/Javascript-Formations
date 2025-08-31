// destructuring = extract values from arrays and objects,
//                 then assign them to variables in a convenient way
//                 [] = to perform arrays destructuring
//                 {} = to perform object destructuring
//                 5 examples

//La destructuration (ou "destructuring" en anglais) 
// est une fonctionnalité du JavaScript qui permet
//  d'extraire rapidement des valeurs à partir 
// d'objets ou de tableaux pour les assigner à des 
// variables. Cela rend le code plus lisible et plus 
// concis.

//---------- Example 1 -----------/
// SWAP THE VALUE OF TWO VARIABLES 
/*
let a = 1;
let b = 2;

[a , b] = [b , a];

console.log(a);
console.log(b);
*/
// ----- example 2 ----
// SWAP 2 ELEMENTS IN ARRY
/*
const colors = ["red","green","blue","black","white" ];

[colors[0], colors[4]]  = [colors[4], colors[0]];

console.log(colors);*/

//---------- example 3 ------------
//ASSIGN ARRAY ELEMENT TO VARIABLES
/*
const colors = ["red","green","blue","black","white"];


const [firstColor, secondColor, thirdColor, ...extraColors] = colors;

console.log(firstColor);
console.log(secondColor);
console.log(thirdColor);
console.log(extraColors);
console.log(colors);
*/
// -------- EXAMPLE 4 ---------
// EXTRACT VALUES FROM OBJECTS
/*

const person1 = {
  firstName : "Alchimiste",
  lastName : "Aigle",
  age : 30,
  job: "desigheur",
}

const person2 = {
  firstName : "Mystique",
  lastName : "Esprit",
  age : 30,
 
}


const {firstName , lastName, age, job='dev ops'} = person2
console.log(firstName);
console.log(lastName);
console.log(age);
console.log(job);
*/
// ----------EXAMPLE 5 -------
// Destructuring in functions parameteres
function dispalayPerson({firstName, lastName, age, job ="senior"}){
    console.log(`name: ${firstName} ${lastName}`)
    console.log(`age: ${age}`)
    console.log(`job: ${job}`)
}

const person1 = {
  firstName : "Alchimiste",
  lastName : "Aigle",
  age : 30,
  job: "desigheur",
}

const person2 = {
  firstName : "Mystique",
  lastName : "Esprit",
  age : 30,
 
}
dispalayPerson(person2)


