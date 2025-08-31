//reduce() = reduce the elements of an array to
//  a single value

/*
const prices = [5,6,7,8,9,10,11,12,13,14,15];

const total = prices.reduce(sum)

console.log(`$${total.toFixed(2)}`)

function sum(accumulator, element){
  return accumulator + element;
}*/

//.toFixed() en JavaScript est utilisée pour
//  formater un nombre en lui décernant un 
// nombre fixe de chiffres après la virgule.
//  Elle renvoie une chaîne de caractères 
// représentant le nombre arrondi à ce nombre 
// de décimales.

const grades = [75, 50, 90, 80, 64, 95];

const maximum = grades.reduce(getmax)
const manimum = grades.reduce(getmin)

console.log(maximum);
console.log(manimum);


function getmax(accumulator, element){
  return Math.max(accumulator, element);
}

function getmin(accumulator, element){
  return Math.min(accumulator, element);
}