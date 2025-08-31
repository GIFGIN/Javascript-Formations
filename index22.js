// function = A   section of reusable code .
//              declara code , use it wherever you want.
//              call the function to execute that code.



function add(x, y){
  return x + y;
  
}
function subtract(x, y){
  return x - y;
}
function multiply(x, y){
  return x * y;
}
function divide(x, y){
  return x / y;
}
function isEven(number){
  return number % 2 === 0 ? true : false;
}

function isValidEmail(email){
   return email.includes("t") ? true : false;
  }

console.log(isValidEmail("eliminda8@gmail.com"))


/*
console.log(add(2, 3));
console.log(subtract(2, 3));
console.log(multiply(2, 6));
console.log(divide(5,2));
console.log(isEven(10));
console.log(isEven(8))
*/



