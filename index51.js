// clusure = A functions defined inside of another function,
//           the inner functions has access to the variables 
//            and scope of the outer functions.
//            allow for private variables and state maintenance
//            Used frequently in JS frameworks: React, Vue, Angylar

//Une closure est une fonction qui "se souvient" de 
// l’environnement dans lequel elle a été créée. 
// Cela signifie qu’elle peut accéder aux variables 
// qui étaient en scope au moment de sa déclaration,
//  même après que la fonction extérieure a fini son
//  exécution.

/*
function outer(){

  let message = "Hello"
  function inner(){
      console.log(message);
  }
  inner()
}

message = "Goodbye";
outer();
*/
/*
function createCounter(){
    let count = 0;
    
    function increment(){
      count++;
      console.log(`Count increased to ${count}`);
    }
    function getCount(){
      return count;
    }
    return {increment, getCount};
}

const counter = createCounter();
counter.increment();
counter.increment();
counter.increment();

console.log(`The current count is ${counter.getCount()}`)



*/
function createGame(){
  
     let score  = 0;

     function increaseScore(points){
       score += points;
       console.log(`+${points}pts`);
     }
     function decreaseScore(points){
       score -= points;
       console.log(`-${points}pts`);
     }
     function getScore(){
       return score;
     }

     return {increaseScore, decreaseScore,getScore};
}

const game = createGame();

game.increaseScore(5);
game.increaseScore(6);
game.decreaseScore(3);
console.log(`The final scrore is ${game.getScore()}pts`)


    