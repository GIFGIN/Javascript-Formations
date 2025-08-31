//Async / Await = Async  = makes a functions return a promises 
//                Await = makes  async functions wait for a promise

//                Allows you write asynchronous code in a synchronous manner
//                Async doesn't have resolve or reject parameters 
//                Evertthing after Await is placed in an event queue




function walDog(){

  return new Promise((resolve, reject) => {
      setTimeout(()=> {


        const degwalked = true;

        if(degwalked){
          resolve('YOU Walk the dog 🦮');
        }else{
          reject("you DIDN'T Walk the dog");
        }
    }, 1500);
  });
}

function cleantKitchen(){

  
  return new Promise ((resolve, reject) =>{
      setTimeout(()=> {

        const kitchenCleaned = true;
        if(kitchenCleaned){

          resolve('YOU Walk the kitchen 🧹');
        }else{
          reject("you DIDN'T Walk the kitchen 🧹")
        }

  }, 2500);
  })
}
function takeOutTrash(){
 
  return new Promise ((resolve, reject) =>{
        setTimeout(()=> {

          const trashTakenOut = true;

          if(trashTakenOut){
              resolve('You take out the trash 🧹');
          }else{
              reject("you DIDN'T Walk the trash 🧹")  
          }
          
        }, 500);
  });
}


async function doChores(){

      try{
           const walDogResult = await walDog();
           console.log(walDogResult);

           const cleantKitchenResult = await cleantKitchen();
           console.log(cleantKitchenResult);

           const takeOutTrashResult = await takeOutTrash();
           console.log(takeOutTrashResult);

           console.log("You finished all the chrores2!")

      }catch(error){
          console.error(error);  
      }


    
}

doChores();