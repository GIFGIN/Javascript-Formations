//rest parameters = (..rest) allow a function work with a variables 
//                    numbers of argume,ts by bundling then into an array

//                    spread = expands an array into separate elements
//                     rest = bundles seperate elements into an array
/*


function openFridge(...foods){
    console.log(...foods);
}

function getFood(...foods) {
  return foods;
}

const food1  = "pizza";
const food2  = "humburger";
const food3  = "hotdog";
const food4  = "sushi";
const food5  = "ramen";

///openFridge(food1, food2, food3, food4, food5);


const foods = getFood(food1, food2, food3, food4, food5);
console.log(foods);*/


/*function sum(...numbers) {

  let result = 0;


  
  for(let number of numbers){

   
   result += number;

  }
  
  return result
  
}

const total =  sum(1, 2, 3);


console.log(`Your total is $${total}`);*/

/*function sum(...numbers){
  let result = 0;

  for(Number of numbers){

    result += number;
  }
  return result;

}

function getAverage(...numbers)

let result = 0;
for (let number of numbers){
  result += number;

}
return result / numbers.length;


const total = getAverage(75, 100, 85, 90, 50);

console.log();*/

function combineStrings(...strings){
  return strings.join(" ");
}

const fullName = combineStrings("Mr.","Spongebob", "Squarepants", "III");
  
console.log(fullName);
