// array =  a variable like structure that can 
//           more than 1 value

let fruits = ["apple", "Orange", "banane", "Mango", "Grapes"];

//fruits.push("citron");
//fruits.pop()
//fruits.unshift("")
//fruits.shift()

//let numOfFruit = fruits.length;
//let index = fruits.indexOf("apple")
/*for(let i=0; i < fruits.length; i+=2){
console.log(fruits[i]);
}*/

/*for(let i = fruits.length - 1; i >= 0; i-- ){
  console.log(fruits[i]);
}
*/
fruits.sort().reverse();

for(let fruit of fruits){
  console.log(fruit)
}





