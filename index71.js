// Promise = An Object that manages asynchronous operations .
//          wrap a promise Object around (asynchronous code)
//          "I promise to return a value"
//           PENDING => RESOLVED or REJECTED
//            new Promise((resolve, reject)  => {asynchronous code})



//DO THESE CHORES IN ORDERµ


// 1. WALK THE DOG
// 2. CLEAN THE KITCHER
// 3. TAKE OUT THE TRASH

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

          const trashTakenOut = false;

          if(trashTakenOut){
              resolve('You take out the trash 🧹');
          }else{
              reject("you DIDN'T Walk the trash 🧹")  
          }
          
        }, 500);
  });
}


walDog(()=>{
  cleantKitchen(()=>{
    takeOutTrash(()=> console.log("You finished all the chores!"));
  });
});

walDog().then(value => {console.log(value); return cleantKitchen()})
         .then(value => {console.log(value); return takeOutTrash()})
         .then(value => {console.log(value); console.log('you finished all the  chrores ')})
         .catch(error => console.error(error));