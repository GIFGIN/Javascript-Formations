//If statement = if a
//  condition is true, execute some 
// code if not, do something else
const myText = document.getElementById("myText");
const mySubmit = document.getElementById("mySubmit");
const resultElement = document.getElementById("resultElement");

let age;

mySubmit.onclick = function () {
  age = Number(myText.value);
  

  if (age >= 100) {
    resultElement.textContent = `You are TOO OLD to enter this site`;
  } 
  else if (age <= 0) {
    resultElement.textContent = `You are TOO YOUNG to enter this site`;
  } 
  else if (age < 18) {
    resultElement.textContent = `You must be 18+ to enter this site`;
  } 
  else {
    resultElement.textContent = `Access granted! Welcome! ✅`;
  }
};
