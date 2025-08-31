// string strict = creanting
                   //form a portion of annother string




//.slice() est une méthode en 
// JavaScript utilisée principalement
//  sur les tableaux (Array) et les
//  chaînes de caractères (String).
//  Voici une explication détaillée 
// en français :
/*
const fullName = 'Alchimiste';

//let firstName = fullName.slice(0,9);
//let lastName = fullName.slice(2,10);


//let fristChar = fullName.slice(0, 1);
//let lastChar = fullName.slice(-5);

let firstName = fullName.slice(-1)

console.log(firstName);*/


const email = "eliminda8@gmail.com"

let username = email.slice(email.indexOf("@"));
let extension = email.slice(email.indexOf("@") + 1);

console.log(username);
console.log(extension);

