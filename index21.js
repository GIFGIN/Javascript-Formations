const min = 1;
const max = 100;
const answer = Math.floor(Math.random() * (max - min + 1 ));

let attempts = 0;
let guess;
let running = true ;

while (running) {
   guess = window.prompt(`Guess a number between ${min} - ${max}`)
   guess = Number(guess);

   if(isNaN(guess)){
      window.alert("enter")

   }else if(guess < min || guess > max){
      window.alert("enter2")

   }else{
      attempts++;
      if(guess < answer){
         window.alert('bien1')

      }else if(guess> answer){
         window.alert('bien')

      }else{
         window.alert(`You found the number in ${answer} attempts`);
      
      }
    }
   running = false ;
  }



  
