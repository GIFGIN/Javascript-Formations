// .filter() = cfreate a new array by 
// filtering out elements

/*
let numbers = [1,2,3,4,5,6,7];
let evenNums = numbers.filter(isEven);
let oddNums = numbers.filter(isOdd);


console.log(evenNums);
console.log(oddNums)

function  isEven(element){
  return element % 2 === 0;
}

function  isOdd(element){
  return element % 2 !== 0;
}

*/
/*
const ages = [16,17, 18, 19, 20, 60];

const adults = ages.filter(isAdult)
const ado = ages.filter(isChild)

console.log(adults)
console.log(ado)

function isAdult(element){
  return element >= 18;
}
function isChild(element){
  return element <= 17;
}*/

const words = ['hello', 'world', 'javascript', 'is', 'awesome'];
const longWords = words.filter(getShortWords);
const logWords = words.filter(getLongWords);

console.log(longWords);
console.log(logWords);


function getShortWords(element){
  return element.length <= 20
}

function getLongWords(element){
  return element.length <= 6
}