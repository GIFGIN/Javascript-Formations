// Eror = An Object that is created to represent a problem that occurs
//        Occut often with user input or establishing a connection

//try { } = Encloses code that might potentially cause an error
//catch { } = Catch and handle any thrown Errors from try { }
//finally { } = (optional) Always executes. Used mostly for clean up
//              ex. Close filles, close connections, release resources

/*
try{
  console.log("Hello");
    // NETWORK ERRORS
    // PROMISE REJECTION
    // SECURITY ERRORS
}
catch(error){
  console.log(error);
}
finally{
  // CLOSE FILES
  // CLOSE CONNECTIONS
  // RELEASE RESOURCES
  console.log("This always executes");
}

console.log("You have reached the end!");
*/
try{
  const dividend = window.prompt("Enter a dividend: ");
  const divisor = window.prompt("Enter a divisor: ");
   
  if(divisor == 0){
        throw new Error("You can't divide by zero! ");
    }
    if(isNaN(devidend) || isNaN(divisor)){
        throw new Error("Vakues must be a number");
        
    }

  const result = dividend / divisor;
  console.log(result);
}
catch(error){
 console.log("Error: ", error);
}

console.log("You have reached the end!");